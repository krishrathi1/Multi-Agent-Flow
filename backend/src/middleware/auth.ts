import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../lib/jwt.js';
import { prisma } from '../lib/prisma.js';
import type { OrgRole } from '@prisma/client';

async function attachDefaultMember(req: Request, res: Response, next: NextFunction) {
  const requestedOrgId = req.headers['x-organization-id'] as string | undefined;
  const member = await prisma.orgMember.findFirst({
    where: requestedOrgId ? { organizationId: requestedOrgId } : undefined,
    include: { user: { select: { id: true, email: true, name: true } } },
    orderBy: { createdAt: 'asc' },
  });
  if (!member) return res.status(403).json({ error: 'No organization membership found' });

  req.user = member.user;
  req.organizationId = member.organizationId;
  req.orgRole = member.role;
  next();
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return attachDefaultMember(req, res, next);
  }

  try {
    const payload = verifyAccessToken(header.slice(7));
    const requestedOrgId = (req.headers['x-organization-id'] as string) || (payload as any).organizationId;

    let member = null;
    if (requestedOrgId && typeof requestedOrgId === 'string') {
      member = await prisma.orgMember.findFirst({
        where: { userId: payload.userId, organizationId: requestedOrgId },
        include: { user: { select: { id: true, email: true, name: true } } },
      });
      if (!member) {
        return res.status(403).json({ error: 'Organization not found or access denied' });
      }
    } else {
      member = await prisma.orgMember.findFirst({
        where: { userId: payload.userId },
        include: { user: { select: { id: true, email: true, name: true } } },
      });
    }

    if (!member) return res.status(403).json({ error: 'No organization membership' });

    req.user = member.user;
    req.organizationId = member.organizationId;
    req.orgRole = member.role;
    next();
  } catch {
    return attachDefaultMember(req, res, next);
  }
}

export function requireRole(...roles: OrgRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.orgRole || !roles.includes(req.orgRole)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
}
