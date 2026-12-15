export const company = {
  name: "RT Global Hub LLC",
  shortName: "RT Global Hub",
  owner: "Shahadat Hossain",
  street: "32 W 3rd St, Apt 2A",
  cityStateZip: "Lansdale, PA 19446",
  phoneDisplay: "(445) 306-4081",
  phoneHref: "tel:4453064081",
  email: "shahadatbijoy6@gmail.com",
  footerEmail: "admin@rtglobalhub.com",
  hours: "Mon–Fri, 9 AM–6 PM ET",
  hoursLong: "Monday–Friday, 9 AM–6 PM Eastern Time",
};

export type ServiceIcon =
  | "office"
  | "warehouse"
  | "logistics"
  | "labor"
  | "admin"
  | "va"
  | "it"
  | "cleaning"
  | "maintenance";

export type Service = {
  name: string;
  category: "Workforce staffing" | "Business support" | "Facility services";
  icon: ServiceIcon;
  desc: string;
  roles: string[];
  isNew?: boolean;
};

export const services: Service[] = [
  {
    name: "Office Staffing",
    category: "Workforce staffing",
    icon: "office",
    desc: "Receptionists, office assistants and clerical staff for short-term coverage, seasonal demand or long-term roles.",
    roles: ["Receptionist", "Office assistant", "Data entry clerk", "Customer service representative"],
  },
  {
    name: "Warehouse Labor",
    category: "Workforce staffing",
    icon: "warehouse",
    desc: "Trained warehouse and fulfillment staff for single shifts, seasonal peaks or ongoing work.",
    roles: ["Picker and packer", "Receiving associate", "Inventory associate", "Shipping and loading"],
  },
  {
    name: "Logistics Support",
    category: "Workforce staffing",
    icon: "logistics",
    desc: "Workforce support for logistics operations, from receiving and staging to last-mile work.",
    roles: ["Dock associate", "Staging and loading", "Delivery helper", "Route support"],
  },
  {
    name: "General Labor",
    category: "Workforce staffing",
    icon: "labor",
    desc: "Dependable labor teams for projects, events, moves and day-to-day operations.",
    roles: ["Event setup and teardown", "Moving help", "Site cleanup", "Material handling"],
  },
  {
    name: "Administrative Support",
    category: "Business support",
    icon: "admin",
    desc: "Skilled staff for records, correspondence, scheduling and daily operations.",
    roles: ["Administrative assistant", "Records clerk", "Scheduling coordinator", "Front desk"],
  },
  {
    name: "Virtual Assistance",
    category: "Business support",
    icon: "va",
    desc: "Remote help with scheduling, inbox management, data entry, customer communication and admin work, without adding in-house headcount.",
    roles: ["Calendar and inbox", "Data entry", "Customer support", "Research and admin"],
    isNew: true,
  },
  {
    name: "IT Services",
    category: "Business support",
    icon: "it",
    desc: "IT support for small and growing businesses: help desk, computer and account setup, and software and website support.",
    roles: ["Help desk support", "Device and account setup", "Website support", "Remote IT help"],
    isNew: true,
  },
  {
    name: "Corporate & Office Cleaning",
    category: "Facility services",
    icon: "cleaning",
    desc: "Scheduled or on-demand cleaning for offices and commercial spaces.",
    roles: ["Recurring office cleaning", "Restrooms and common areas", "Post-event cleanup", "Move-in and move-out cleaning"],
  },
  {
    name: "Maintenance & Repair Support",
    category: "Facility services",
    icon: "maintenance",
    desc: "General facility and equipment maintenance and repair support to keep your site running.",
    roles: ["General facility upkeep", "Minor repairs", "Furniture and fixture assembly", "Preventive maintenance help"],
  },
];

export const serviceCategories = [
  "Workforce staffing",
  "Business support",
  "Facility services",
] as const;

/** Values saved in the jobs.service_category column. Keep existing values unchanged. */
export const jobCategories = [
  "office-staffing",
  "virtual-assistants",
  "it-services",
  "warehouse-labor",
  "cleaning-maintenance",
  "general-labor",
  "administrative-support",
  "logistics-support",
] as const;

export function categoryLabel(value: string) {
  if (value === "it-services") return "IT services";
  return value.replace(/-/g, " ");
}
