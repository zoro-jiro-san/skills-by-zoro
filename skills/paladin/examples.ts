import { Paladin, Permission, Role } from '@zoro/paladin';

// ✨ Example 1: Basic Agent with Permissions
export async function example_basic_agent() {
  const agent = new Paladin.Agent('content-reviewer');
  
  agent.allow(Permission.READ, { resource: 'drafts/*' });
  agent.allow(Permission.WRITE, { resource: 'reviews/*' });
  
  const result = await agent.execute({
    action: 'review_draft',
    draft_id: 'draft-42'
  });
  
  console.log('Action verified:', result.verified);
  console.log('Signature:', result.signature);
}

// ✨ Example 2: Role-Based Access Control
export async function example_rbac() {
  const admin = new Paladin.Agent('admin-bot', {
    role: Role.ADMIN
  });
  
  const reviewer = new Paladin.Agent('review-bot', {
    role: Role.REVIEWER
  });
  
  // Admin can do everything
  await admin.execute({ action: 'delete_document', doc_id: 'old-doc' });
  
  // Reviewer can only review
  try {
    await reviewer.execute({ action: 'delete_document', doc_id: 'doc' });
  } catch (e) {
    console.log('Permission denied:', e.message);
  }
}

// ✨ Example 3: Audit Trail
export async function example_audit_trail() {
  const agent = new Paladin.Agent('audited-agent');
  
  agent.allow(Permission.WRITE, { resource: 'transactions/*' });
  
  const result = await agent.execute({
    action: 'process_transaction',
    amount: 100,
    recipient: 'alice@example.com',
    reasoning: 'Payment for services'
  });
  
  // Full audit trail
  const auditLog = await agent.getAuditLog();
  console.log('Audit entries:', auditLog.length);
  auditLog.forEach(entry => {
    console.log(`[${entry.timestamp}] ${entry.action} by ${entry.agent}`);
    console.log(`  Status: ${entry.status}, Signature: ${entry.signature}`);
  });
}

// ✨ Example 4: Multi-Agent Coordination
export async function example_multi_agent_governance() {
  const agents = [
    new Paladin.Agent('finance-bot', { role: Role.OPERATOR }),
    new Paladin.Agent('compliance-bot', { role: Role.AUDITOR }),
    new Paladin.Agent('executive-bot', { role: Role.APPROVER })
  ];
  
  // Each agent has specific permissions
  agents[0].allow(Permission.WRITE, { resource: 'ledger/*' });
  agents[1].allow(Permission.READ, { resource: 'ledger/*' });
  agents[2].allow(Permission.EXECUTE, { resource: 'approvals/*' });
  
  // Actions cascade through governance model
  const tx = await agents[0].execute({ action: 'create_payment' });
  await agents[1].execute({ action: 'audit_payment', tx_id: tx.id });
  await agents[2].execute({ action: 'approve_payment', tx_id: tx.id });
}

// ✨ Example 5: Custom Permissions
export async function example_custom_permissions() {
  const agent = new Paladin.Agent('custom-bot');
  
  // Define custom permission rules
  agent.allow('sensitive_read', {
    resource: 'admin/*',
    requires_approval: true,
    log_reason: true
  });
  
  agent.allow('data_export', {
    resource: 'customer_data/*',
    rate_limit: '10 per hour',
    require_encryption: true
  });
  
  const result = await agent.execute({
    action: 'export_customer_data',
    filter: { region: 'EU' },
    encryption: 'AES-256'
  });
  
  console.log('Export executed & encrypted:', result.verified);
}
