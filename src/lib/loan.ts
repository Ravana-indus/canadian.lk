export function estimateLoan(tuition: number) {
  const loan = Math.min(tuition * 0.75, 65000);
  return { loan, balance: tuition - loan };
}
