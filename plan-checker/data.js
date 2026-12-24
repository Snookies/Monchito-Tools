// Edit this file to update prices, plans or equipment. No build step needed.
// Fields for plans: n = name, mrc = monthly price, on = enabled (true/false), d = download Mbps, u = upload Mbps

// Monthly price of adding a phone line. Plans with "with Phone" in their name already include it.
const PHONE_MRC = 5;

// Monthly price of each extra eero (on top of the one a Connext plan includes)
const EERO_MRC = { "eero 7": 6, "eero Pro 7": 10, "eero Max 7": 22 };

const ZHONES = [
  { model: "2402",   ports: "2x 1G",          bw: 1,   wifi: "No",                 phone: false, tech: "GPON" },
  { model: "2424",   ports: "4x 1G",          bw: 1,   wifi: "No",                 phone: true,  tech: "GPON" },
  { model: "2428",   ports: "4x 1G",          bw: 1,   wifi: "Yes (WiFi 5)",       phone: true,  tech: "GPON" },
  { model: "2426A1", ports: "4x 1G",          bw: 1,   wifi: "Yes (WiFi 5, 2.4 GHz only)", phone: true, tech: "GPON" },
  { model: "2466GN", ports: "4x 1G",          bw: 1,   wifi: "Yes (WiFi 6)",       phone: true,  tech: "GPON" },
  { model: "2624A",  ports: "4x 1G",          bw: 1,   wifi: "No",                 phone: true,  tech: "GPON" },
  { model: "2644A",  ports: "4x 1G",          bw: 1,   wifi: "No",                 phone: true,  tech: "GPON" },
  { model: "5211",   ports: "1x 2.5G",        bw: 2.5, wifi: "No",                 phone: true,  tech: "XGS-PON" },
  { model: "5222",   ports: "1x 10G, 2x 1G",  bw: 10,  wifi: "No",                 phone: true,  tech: "XGS-PON" },
  { model: "5225A",  ports: "1x 10G, 4x 1G",  bw: 10,  wifi: "No",                 phone: true,  tech: "XGS-PON" },
  { model: "5228",   ports: "1x 2.5G, 4x 1G", bw: 2.5, wifi: "Yes (WiFi 6)",       phone: true,  tech: "XGS-PON" },
  { model: "5302",   ports: "1x 10G, 1x 2.5G",bw: 10,  wifi: "No",                 phone: false, tech: "XGS-PON" }
];

// Order in which compatible Zhones are suggested (first match wins), per plan family.
const PREFERRED = {
  // Ethernet: no eero, customer uses their own router -> 5211 is the usual choice
  ethernet: ["5211", "5302", "2424", "2624A", "2644A", "5228", "5222", "5225A", "2402", "2428", "2426A1", "2466GN"],
  // Connext: Zhone + eero, so Zhone WiFi is not needed
  connext:  ["2402", "2424", "2624A", "2644A", "5211", "5228", "5222", "5225A", "5302", "2428", "2426A1", "2466GN"]
};

const PLANS = [
  { n: "Gig24+SpecialFee", mrc: 70, on: false, d: 1000, u: 1000 },
  { n: "Gigabit-24m", mrc: 70, on: false, d: 1000, u: 1000 },
  { n: "Gigabit-NC", mrc: 70, on: false, d: 1000, u: 1000 },
  { n: "LifeLine-24m", mrc: 50, on: true, d: 1000, u: 1000 },
  { n: "Optico Connext 200Mbps (v7)", mrc: 40, on: true, d: 200, u: 200, eero: "eero 7" },
  { n: "Optico Connext 700Mbps (v7)", mrc: 55, on: true, d: 700, u: 700, eero: "eero 7" },
  { n: "Optico Connext 2Gbps (v7)", mrc: 75, on: true, d: 2000, u: 2000, eero: "eero 7" },
  { n: "Optico Connext 3Gbps (v7)", mrc: 120, on: true, d: 3000, u: 3000, eero: "eero Pro 7" },
  { n: "Optico Connext 4Gbps (v7)", mrc: 150, on: true, d: 4000, u: 4000, eero: "eero Pro 7" },
  { n: "Optico Ethernet 200Mbps (v7)", mrc: 39, on: true, d: 200, u: 200 },
  { n: "Optico Ethernet 700Mbps (v7)", mrc: 54, on: true, d: 700, u: 700 },
  { n: "Optico Ethernet 2Gbps (v7)", mrc: 74, on: true, d: 2000, u: 2000 },
  { n: "Optico Ethernet 3Gbps (v7)", mrc: 119, on: true, d: 3000, u: 3000 },
  { n: "Optico Ethernet 4Gbps (v7)", mrc: 149, on: true, d: 4000, u: 4000 },
  { n: "Optico Connext 1000+ (v6)", mrc: 75, on: true, d: 1000, u: 1000 },
  { n: "Optico SMB Connext 2500 (v6)", mrc: 351.99, on: true, d: 2500, u: 1000 },
  { n: "Optico SMB Connext 1000+ (v6)", mrc: 271.99, on: true, d: 1000, u: 1000 },
  { n: "Optico SMB Connext 400+ (v6)", mrc: 123.99, on: true, d: 400, u: 400 },
  { n: "Optico SMB Connext 600+ (v6)", mrc: 173.99, on: true, d: 600, u: 600 },
  { n: "Optico SMB Connext 350+ (v6)", mrc: 86.99, on: true, d: 350, u: 350 },
  { n: "Optico SMB Connext 150+ (v6)", mrc: 56.99, on: true, d: 150, u: 150 },
  { n: "Optico Connext 2500 (v6)", mrc: 85, on: true, d: 2500, u: 1000 },
  { n: "Optico Connext 2500+ (v6)", mrc: 115, on: true, d: 2500, u: 2500 },
  { n: "Optico Connext 4000 (v6)", mrc: 140, on: true, d: 4000, u: 1000 },
  { n: "Optico Connext 4000+ (v6)", mrc: 150, on: true, d: 4000, u: 4000 },
  { n: "Optico Connext 5000 (v6)", mrc: 190, on: true, d: 5000, u: 1000 },
  { n: "OpticoFiber 10 Megabit BasicPlus (V3)", mrc: 15, on: true, d: 10, u: 2 },
  { n: "OpticoFiber 30 Megabit with Phone (V3)", mrc: 34.99, on: false, d: 30, u: 4 },
  { n: "OpticoFiber 300+ (v5)", mrc: 35, on: true, d: 300, u: 300 },
  { n: "OpticoFiber 300+ (v5) fIT", mrc: 45, on: true, d: 300, u: 300 },
  { n: "OpticoFiber 300Mbps", mrc: 48.99, on: false, d: 300, u: 300 },
  { n: "OpticoFiber 500+ (v5)", mrc: 45, on: true, d: 500, u: 500 },
  { n: "Optico Connext 500+ (v6)", mrc: 55, on: true, d: 500, u: 500 },
  { n: "OpticoFiber Internet 100Mbps (v2)", mrc: 70, on: true, d: 100, u: 100 },
  { n: "OpticoFiber 100+ (v5)", mrc: 30, on: true, d: 100, u: 100 },
  { n: "OpticoFiber 100 Megabit (V3)", mrc: 30, on: true, d: 100, u: 20 },
  { n: "OpticoFiber 100Mb (v4)", mrc: 70, on: true, d: 100, u: 20 },
  { n: "OpticoFiber 1000 Megabit & WiFi5 (V3)", mrc: 70, on: true, d: 1000, u: 1000 },
  { n: "OpticoFiber 1000+ (v5)", mrc: 70, on: true, d: 1000, u: 1000 },
  { n: "OpticoFiber 1000+ (v5) fIT", mrc: 70, on: true, d: 1000, u: 1000 },
  { n: "OpticoFiber Internet 500 Mbps (v2)", mrc: 70, on: true, d: 500, u: 100 },
  { n: "OpticoFiber Internet 250 Mbps (v2)", mrc: 100, on: true, d: 250, u: 100 },
  { n: "OpticoFiber Office 250 Mbps (v2)", mrc: 125, on: true, d: 250, u: 100 },
  { n: "OpticoFiber 300 Megabits with Phone (V3)", mrc: 68.99, on: false, d: 300, u: 300 },
  { n: "OpticoFiber 2500 (v5)", mrc: 75, on: true, d: 2500, u: 1000 },
  { n: "OpticoFiber 2500 (v5) fIT", mrc: 79, on: true, d: 2500, u: 1000 },
  { n: "OpticoFiber 2500+ (v5)", mrc: 110, on: true, d: 2500, u: 2500 },
  { n: "OpticoFiber XGS 2500 Megabit & WiFi6", mrc: 110, on: true, d: 2500, u: 2500 },
  { n: "OpticoFiber 4000 (v5)", mrc: 120, on: true, d: 4000, u: 1000 },
  { n: "OpticoFiber 4000+ (v5)", mrc: 130, on: true, d: 4000, u: 4000 },
  { n: "OpticoFiber XGS 4000 Megabit", mrc: 140, on: true, d: 4000, u: 4000 },
  { n: "OpticoFiber Gigabit Internet (v2)", mrc: 350, on: true, d: 1000, u: 100 },
  { n: "OpticoFiber Gigabit Office (v2)", mrc: 375, on: true, d: 1000, u: 100 },
  { n: "OpticoFiber Two Gigabit (V3)", mrc: 250, on: false, d: 2000, u: 1000 },
  { n: "OpticoFiber Gigabit Duo (v3)", mrc: 100, on: false, d: 2000, u: 1000 },
  { n: "OpticoFiber XGS 2.5 Gigabit", mrc: 110, on: false, d: 2500, u: 2500 },
  { n: "zzOpticoFiber Gigabit", mrc: 70, on: false, d: 1000, u: 1000 },
  { n: "zOpticoFiber Internet 150Mbps", mrc: 110, on: false, d: 150, u: 15 },
  { n: "zOpticoFiber Internet 240 Mbps", mrc: 130, on: false, d: 240, u: 20 },
  { n: "zOpticoFiber Internet 75Mbps", mrc: 90, on: false, d: 75, u: 8 },
  { n: "zOpticoFiber Internet 500 Mbps", mrc: 180, on: false, d: 500, u: 40 },
  { n: "zOpticoFiber Internet 600Mbps", mrc: 230, on: false, d: 600, u: 40 },
  { n: "zOpticoFiber Office 75 Mbps", mrc: 115, on: false, d: 75, u: 8 },
  { n: "zOpticoFiber Office 240 Mbps", mrc: 159, on: false, d: 240, u: 20 },
  { n: "zOpticoFiber Office 500 Mbps", mrc: 199, on: false, d: 500, u: 40 },
  { n: "zOpticoFiber Office 600 Mbps", mrc: 249, on: false, d: 600, u: 40 },
  { n: "zOpticoFiber Giga Office Basic", mrc: 250, on: false, d: 500, u: 5 },
  { n: "zOpticoFiber Giga Office Silver", mrc: 550, on: false, d: 1000, u: 50 },
  { n: "zOpticoFiber Giga Office Gold", mrc: 899, on: false, d: 1000, u: 100 },
  { n: "zOpticoFiber Giga Office", mrc: 199, on: false, d: 1000, u: 10 }
];
