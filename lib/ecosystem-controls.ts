// Standalone registration toggle for RoyalArm GEN (no SysAdmin dependency).
export async function isRegistrationOpen(_app: "genealogy" | "haylingo"): Promise<boolean> {
  return process.env.GEN_REGISTRATION_OPEN !== "0";
}
