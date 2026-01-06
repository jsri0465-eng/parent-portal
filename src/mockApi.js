const delay = (ms) => new Promise((r) => setTimeout(r, ms));

const DB = {
  otp: "1234",
  children: [
    { id: "child1", name: "Child 1", className: "3A", grade: "Grade 3" },
    { id: "child2", name: "Child 2", className: "1B", grade: "Grade 1" },
  ],
};

export async function sendOtp(mobile) {
  await delay(500);
  const digits = String(mobile || "").replace(/\D/g, "");
  if (digits.length !== 10) throw new Error("Enter valid 10-digit mobile number");
  return { ok: true, message: "OTP sent", devOtp: DB.otp };
}

export async function verifyOtp(mobile, otp) {
  await delay(500);
  if (otp !== DB.otp) throw new Error("Invalid OTP (try 1234)");
  return { token: "mock-token-123" };
}

export async function getFamily(token) {
  await delay(400);
  if (!token) throw new Error("Unauthorized");
  return {
    children: DB.children.map(({ id, name }) => ({ id, name })),
  };
}

export async function getChildDetails(token, childId) {
  await delay(400);
  if (!token) throw new Error("Unauthorized");
  const child = DB.children.find((c) => c.id === childId);
  if (!child) throw new Error("Child not found");
  return child;
}