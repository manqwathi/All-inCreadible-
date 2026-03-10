const allocations = {
  staticToken: 15,
  development: 0.75,
  taxesAndRevenue: 18,
  subDomain: 25,
  payments: 8,
  maintenance: 10
};

const totalAssigned = Object.values(allocations).reduce((a, b) => a + b, 0);
const idle = 100 - totalAssigned;

console.log(`All inCreadible (ac.io) Investment Structure:`);
console.table({...allocations, idle});
