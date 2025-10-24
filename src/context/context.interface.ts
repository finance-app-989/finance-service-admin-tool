export interface RequestContext {
  userId?: string;
  email?: string;
  role?: string;
  requestId: string;
}

export interface ContextMetadata {
  context: RequestContext;
}
