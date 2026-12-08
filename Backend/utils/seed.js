import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Organization from '../models/Organization.js';
import Policy from '../models/Policy.js';

if (process.env.NODE_ENV === 'production') {
  throw new Error('Seeding is blocked in production');
}

const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;
const auditorPassword = process.env.AUDITOR_PASSWORD;
if (!adminEmail || !adminPassword) {
  throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD are required for seeding');
}
if (!auditorPassword) {
  throw new Error('AUDITOR_PASSWORD is required for seeding');
}

await connectDB();
await Promise.all([
  User.deleteMany({}),
  Organization.deleteMany({}),
  Policy.deleteMany({})
]);

const admin = await User.create({
  fullName: process.env.INITIAL_ADMIN_NAME || 'System Administrator',
  email: adminEmail,
  password: adminPassword,
  role: 'admin',
  department: 'Administration',
  active: true
});
const organization = await Organization.create({
  name: 'SMIU University', type: 'University', department: 'Main Campus',
  totalEmployees: 450, totalComputers: 800, totalServers: 25, contactPerson: 'Registrar',
  contactEmail: 'registrar@smiu.edu.pk', phone: '+92-21-111-47648',
  address: 'Sindh Madressatul Islam University, Karachi',
  description: 'Initial demonstration organization.', status: 'Active'
});
await User.create({
  fullName: 'Ahmed Khan', email: 'auditor@smiu.edu.pk', employeeId: 'AUD-001',
  department: 'IT Audit', phone: '+92-300-1112233',
  password: auditorPassword,
  role: 'auditor', active: true, assignedOrganizations: [organization._id]
});

const policies = [
  ['POL-001','Password Security Policy','Password Security'],['POL-002','Antivirus Policy','Endpoint Security'],
  ['POL-003','Firewall Security Policy','Network Security'],['POL-004','Database Backup Policy','Data Management'],
  ['POL-005','Access Control Policy','Identity & Access'],['POL-006','Data Protection Policy','Data Security'],
  ['POL-007','Two-Factor Authentication Policy','Identity & Access'],['POL-008','Software Update Policy','Endpoint Security'],
  ['POL-009','Email Security Policy','Communication'],['POL-010','Physical Security Policy','Physical Security']
];
for (const [policyId,name,category] of policies) {
  await Policy.create({
    policyId, name, category, description: `Organization policy for ${name.toLowerCase()}.`,
    requirements: [`Define and enforce ${name.toLowerCase()} controls.`],
    riskLevel: ['Antivirus Policy','Firewall Security Policy','Access Control Policy'].includes(name) ? 'Critical' : 'High',
    status: 'Active'
  });
}

console.log(JSON.stringify({ adminCreated: Boolean(admin._id), auditorCreated: true, organization: organization.name }, null, 2));
await mongoose.disconnect();
