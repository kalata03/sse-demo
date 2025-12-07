let clients = [];
let currentStatus = 'OPERATIONAL';

export function addClient(res) {
  clients.push(res);
  
  // Send current status to new client
  res.write(`data: ${JSON.stringify({
    message: `Current status: ${currentStatus}`,
    timestamp: new Date().toISOString(),
    triggeredBy: 'System',
    status: currentStatus
  })}\n\n`);
}

export function removeClient(res) {
  clients = clients.filter(c => c !== res);
  console.log(`Client disconnected. Total: ${clients.length}`);
}

export function sendEvent(data) {
  console.log(`Broadcasting to ${clients.length} clients:`, data);
  
  // Update current status if provided
  if (data.status) {
    currentStatus = data.status;
  }
  
  clients.forEach(res => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  });
}

// ← Add this helper function
export function getNextStatus() {
  const statuses = ['OPERATIONAL', 'MAINTENANCE', 'GROUNDED'];
  const currentIndex = statuses.indexOf(currentStatus);
  const nextIndex = (currentIndex + 1) % statuses.length;
  return statuses[nextIndex];
}