import "dotenv/config";
import bcrypt from "bcryptjs";
import { db } from "./db.js";

async function main() {
  const o = db.orm.public;
  const passwordHash = await bcrypt.hash("password123", 10); // dev only

  const eng = await o.Department.create({ name: "Engineering" });
  const design = await o.Department.create({ name: "Design" });
  const ops = await o.Department.create({ name: "Operations" });

  await o.LeaveType.createAll([
    { name: "Annual", yearlyDays: 12 },
    { name: "Sick", yearlyDays: 5 },
    { name: "Unpaid", yearlyDays: 0 }, // 0 = unlimited
  ]);

  const admin = await o.Employee.create({
    email: "admin@example.com",
    name: "Rajan Karki",
    role: "ADMIN",
    passwordHash,
    departmentId: ops.id,
  });
  const anita = await o.Employee.create({
    email: "anita@example.com",
    name: "Anita Thapa",
    role: "MANAGER",
    passwordHash,
    departmentId: eng.id,
    managerId: admin.id,
  });
  const mina = await o.Employee.create({
    email: "mina@example.com",
    name: "Mina Rai",
    role: "MANAGER",
    passwordHash,
    departmentId: design.id,
    managerId: admin.id,
  });
  await o.Employee.createAll([
    {
      email: "bikash@example.com",
      name: "Bikash Shrestha",
      role: "EMPLOYEE",
      passwordHash,
      departmentId: eng.id,
      managerId: anita.id,
    },
    {
      email: "sita@example.com",
      name: "Sita Gurung",
      role: "EMPLOYEE",
      passwordHash,
      departmentId: design.id,
      managerId: mina.id,
    },
  ]);

  await o.Holiday.createAll([{ date: "2026-12-30", name: "Sample holiday" }]);

  console.log("Seeded");
  await db.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
