import { BookOpenCheck, ScanFace } from "lucide-react";

const px = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const PRODUCTS = [
  {
    slug: "tickin-book",
    name: "Tickin Book",
    type: "Web HRMS & Manual Check-In",
    icon: BookOpenCheck,
    summary:
      "Browser-based manual login check-in with GPS and live selfie, paired with full web HRMS management for employees, leave, permissions, payroll and payslips.",
    intro:
      "Tickin Book is a complete web HRMS application built for teams that check in from a browser. Employees plan their day and mark manual check-in with GPS and a live selfie inside the office geofence, while HR manages every employee, leave request, permission and monthly payslip from one web console.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH1N8jE5oj6vELgH4_pbb39zXnuwPzQrxBZt2Gz0MVap-GQUpY_fhGZ_E&s=10",
    imageAlt: "Employee checking in and managing daily work in Tickin Book web HRMS",
    points: [
      "Manual browser check-in",
      "GPS + live selfie verification",
      "Geofence & late reason log",
      "Leave, permissions & payroll",
    ],
    specs: [
      { label: "Platform", value: "100% Web" },
      { label: "Check-in", value: "Manual + GPS" },
      { label: "Payroll", value: "Auto payslips" },
      { label: "Control", value: "HRMS portal" },
    ],
    cardPoints: [
      "Manual login check-in with locked GPS pin, live selfie & office geofence",
      "Daily task planner before clock-in with progress tracking",
      "Leave, permission, holiday & employee self-service portal",
      "Attendance-linked payroll calculation, payslips & HR letters",
    ],
    highlights: [
      [
        px(3184435),
        "Verified manual login check-in",
        "Employees log in from any browser and mark attendance manually with built-in proof, so remote or office check-ins stay accurate without extra hardware.",
        [
          "GPS location pin is read directly from the device and cannot be dragged or faked",
          "Live camera selfie captured at check-in and check-out",
          "Office geofence restricts standard check-ins to approved workplace coordinates",
          "Late arrivals automatically prompt for a reason shared with HR and admins",
        ],
      ],
      [
        px(3184356),
        "Daily task plan before the clock starts",
        "Every employee lists what they plan to work on before checking in, keeping daily goals clear for both the individual and their manager.",
        [
          "Add daily work items in one line right at check-in",
          "Track task completion count and percentage through the shift",
          "View personal attendance history and monthly calendar in one menu",
          "Managers see daily work status alongside attendance logs",
        ],
      ],
      [
        px(6476265),
        "Complete web HRMS for employee management",
        "Manage every employee record on the web — onboarding, departments, shifts, holidays, leave approvals, permissions and official letters.",
        [
          "Centralized employee directory with roles, departments and shift rules",
          "Online leave and hourly permission requests with instant approval workflow",
          "Company holiday calendar synced across all employee dashboards",
          "Self-service access to payslips, requests and HR letters",
        ],
      ],
      [
        px(3183126),
        "Attendance and leave straight to payslip & payroll",
        "Stop copying attendance sheets into salary spreadsheets at month-end. Tickin Book turns verified logs into ready-to-issue payroll.",
        [
          "Calculates payable days from check-ins, half-days, holidays and approved leave",
          "Factors in late marks and permission rules automatically",
          "Generates itemized monthly payslips employees can download anytime",
          "Exports clean monthly payroll and attendance reports for accounts",
        ],
      ],
    ],
    platforms: [
      {
        title: "Employee Web Portal",
        subtitle: "Self-service & daily check-in",
        items: [
          "Manual browser login check-in & check-out",
          "Live selfie capture & locked GPS verification",
          "Daily task plan & completion tracking",
          "Apply for leave, permissions & download payslips",
        ],
      },
      {
        title: "HR & Admin Web Management",
        subtitle: "Complete HRMS operations",
        items: [
          "Manage every employee profile, role & shift",
          "Configure office geofence & late-entry rules",
          "Approve leave, permissions & attendance logs",
          "Run monthly payroll, payslips & official letters",
        ],
      },
    ],
    stepsHeading: "From manual check-in to monthly payslip",
    steps: [
      ["Plan & log in", "Employees sign in on the web and list their daily tasks before clocking in."],
      ["GPS & selfie", "Capture live selfie and locked GPS location inside the approved office geofence."],
      ["Manage requests", "HR reviews late reasons, leave applications and hourly permissions online."],
      ["Run payroll", "Verified attendance and leave calculate monthly salaries and generate payslips."],
    ],
    features: [
      [
        "Manual Check-In",
        [
          "Browser login check-in / out",
          "Non-editable GPS pin",
          "Live camera selfie",
          "Office geofence & late reason",
        ],
      ],
      [
        "Employee & HRMS",
        [
          "Full employee directory",
          "Departments & shift rules",
          "Attendance calendar & history",
          "Employee letters & records",
        ],
      ],
      [
        "Leave & Permissions",
        [
          "Leave balance & requests",
          "Hourly permission tracking",
          "Manager & HR approvals",
          "Company holiday calendar",
        ],
      ],
      [
        "Payroll & Payslips",
        [
          "Attendance-driven calculation",
          "Automated deductions & overtime",
          "Downloadable PDF payslips",
          "Monthly payroll exports",
        ],
      ],
    ],
    audience: [
      "Offices and hybrid teams using browser-based manual login check-in",
      "Businesses needing GPS and selfie proof without buying biometric devices",
      "HR teams replacing manual attendance registers and salary spreadsheets",
      "Growing companies that want employee, leave and payroll data in one web portal",
    ],
    faqs: [
      [
        "Can an employee change or spoof their check-in location?",
        "No. The map coordinates are read directly from browser GPS at the moment of check-in and cannot be dragged or edited.",
      ],
      [
        "What happens if an employee checks in late?",
        "Tickin Book flags the late arrival and asks the employee to select or enter a reason, which is immediately visible to HR and admins.",
      ],
      [
        "Do employees need a dedicated biometric device?",
        "No. Tickin Book runs in any modern desktop or mobile browser with camera and location permission.",
      ],
      [
        "How does payroll work with leave and permissions?",
        "All approved leaves, holidays, late flags and permissions feed directly into the monthly payroll run, so payslips are calculated automatically without retyping data.",
      ],
    ],
  },
  {
    slug: "tickin-pro",
    name: "Tickin Pro",
    type: "Face Recognition App & Admin Dashboard",
    icon: ScanFace,
    summary:
      "Automated face recognition on workplace devices powered by Google ML Kit auto face detection, paired with the Tickin Pro Admin Dashboard for live attendance, leave, permissions, payroll and payslips.",
    intro:
      "Tickin Pro combines an automated face recognition terminal app with a central web HRMS admin dashboard. Place an approved Android phone or tablet at your workplace — Google ML Kit automatically detects and matches each employee's face in seconds, while the Tickin Pro Admin Dashboard manages live attendance, shifts, leave, permissions, payroll and payslips.",
    image: "https://www.vesuretech.com/uploads/userfiles/files/1783678083_face-recoginized.jpg",
    imageAlt: "Tickin Pro face recognition attendance device and admin dashboard",
    points: [
      "Google ML Kit face detection",
      "Automated device kiosk app",
      "Tickin Pro Admin Dashboard",
      "Leave, permissions & payroll",
    ],
    specs: [
      { label: "Detection", value: "Google ML Kit" },
      { label: "Device app", value: "Android kiosk" },
      { label: "Management", value: "Web dashboard" },
      { label: "Payroll", value: "Auto payslips" },
    ],
    cardPoints: [
      "Auto face detection & recognition on workplace devices via Google ML Kit",
      "Stop buddy punching — no ID cards, PINs or fingerprint hardware needed",
      "Tickin Pro Admin Dashboard for live status, shifts & device approvals",
      "Full HRMS control: attendance, leave, permissions, payroll & payslips",
    ],
    highlights: [
      [
        px(3182772),
        "Automated face recognition with Google ML Kit",
        "Employees simply look at the approved workplace device. Google ML Kit automatically detects the face, matches it against enrolled templates and marks attendance with zero manual steps.",
        [
          "Real-time auto face detection powered by Google ML Kit on Android devices",
          "One-time face template enrollment per employee managed from the dashboard",
          "Works on any approved Android phone or tablet — no costly biometric machine required",
          "Offline punches are stored safely on the device and sync automatically when online",
        ],
      ],
      [
        px(3183126),
        "Tickin Pro Admin Dashboard — live office visibility",
        "Monitor your entire workforce in real time from the web admin dashboard. Know who is on the floor, who arrived late and which department needs attention.",
        [
          "Live counters for Present, Late, Half Day, On Leave and Absent employees",
          "Department-wise attendance breakdown and 7-day attendance trends",
          "Flexible shift schedules with configurable grace time and half-day thresholds",
          "Device control: only admin-approved kiosk terminals can record face punches",
        ],
      ],
      [
        px(3183131),
        "Leave, permissions & HR action queue in one place",
        "Every pending HR action sits in one unified queue on the Tickin Pro web dashboard, so leave approvals and attendance fixes never slip through.",
        [
          "Approve or reject employee leave requests and hourly permissions",
          "Review and resolve attendance correction requests with full audit trails",
          "Track employees still pending face template enrollment",
          "Manage employee profiles, departments, holidays and role-based access",
        ],
      ],
      [
        px(6476265),
        "Automated payslip & payroll calculation",
        "Every face punch from the recognition app connects directly to payroll. Attendance, shift grace time, leaves and permissions calculate salaries accurately.",
        [
          "Face attendance logs automatically compute payable days, late marks and overtime",
          "Approved leaves, permissions and holidays sync into salary rules",
          "One-click monthly payroll run and downloadable employee payslips",
          "Role-based permissions for HR managers, branch leads and payroll admins",
        ],
      ],
    ],
    platforms: [
      {
        title: "Tickin Pro Face Recognition App",
        subtitle: "Workplace device / kiosk terminal",
        items: [
          "Automatic face detection using Google ML Kit",
          "Instant check-in & check-out by looking at the camera",
          "Stops buddy punching and proxy attendance",
          "Offline punch capture with automatic cloud sync",
        ],
      },
      {
        title: "Tickin Pro Admin Web Dashboard",
        subtitle: "Complete HRMS & device management",
        items: [
          "Live attendance monitor, department stats & 7-day trends",
          "Employee management, shift grace rules & terminal approvals",
          "Leave management, hourly permissions & attendance corrections",
          "Automated payroll calculation, payslips & exportable reports",
        ],
      },
    ],
    stepsHeading: "How face recognition connects to HR & payroll",
    steps: [
      ["Approve & enrol", "Authorize a workplace Android device and save each employee's face template once."],
      ["Auto detect", "Google ML Kit detects the face in the camera automatically as employees walk up."],
      ["Match & record", "The app matches the face, logs the punch with timestamp and syncs to the dashboard."],
      ["Manage & pay", "Admins oversee live attendance, leave, permissions, payroll and payslips on the web."],
    ],
    features: [
      [
        "Face Recognition App",
        [
          "Google ML Kit auto detection",
          "Enrolled face templates",
          "Shared Android kiosk mode",
          "Offline punch sync",
        ],
      ],
      [
        "Admin Dashboard",
        [
          "Live present / late / absent view",
          "Department & 7-day trends",
          "Shift & grace-time rules",
          "Approved terminal control",
        ],
      ],
      [
        "Leave & HRMS",
        [
          "Employee management",
          "Leave & permission approvals",
          "Attendance corrections",
          "Pending face setup list",
        ],
      ],
      [
        "Payroll & Control",
        [
          "Automated payroll calculation",
          "Monthly payslips",
          "Role-based access control",
          "Attendance & salary exports",
        ],
      ],
    ],
    audience: [
      "Offices, factories, showrooms and warehouses replacing fingerprint or card machines",
      "Teams wanting hands-free automated attendance using Google ML Kit face detection",
      "Admins managing multiple shifts, grace times and shared entry terminals",
      "Businesses that want face attendance, leave, permissions and payslips unified on the web",
    ],
    faqs: [
      [
        "Do we need to buy a dedicated biometric hardware machine?",
        "No. Tickin Pro turns a standard Android phone or tablet into an approved face recognition attendance terminal.",
      ],
      [
        "How does the automatic face detection work?",
        "The Tickin Pro device app uses Google ML Kit machine learning to detect a face in front of the camera automatically and match it against enrolled employee templates.",
      ],
      [
        "What happens if the office internet goes down?",
        "Punches recorded on an approved terminal are queued offline on the device and automatically sync to the Tickin Pro Admin Dashboard once connectivity returns.",
      ],
      [
        "Can HR manage leave, permissions and payroll in Tickin Pro too?",
        "Yes. The web admin dashboard handles every employee, leave and permission approvals, attendance corrections, role access, and automated payroll and payslip generation.",
      ],
    ],
  },
];
