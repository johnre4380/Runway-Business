// Runway sample data — every page loads this file.
// Fake young clients of a financial advisor, with early "drifting away" signals
// and a suggested useful outreach. Read it from any page via window.RUNWAY_DATA.

window.RUNWAY_DATA = {
  advisor: { name: "Sample Advisor", firm: "Northbridge Wealth" },

  clients: [
    {
      id: "c001",
      name: "Maya Chen",
      age: 27,
      clientSince: "2024-03-12",
      accountValue: 18400,
      lastLogin: "2026-09-02",
      lastMeeting: "2026-04-18",
      monthlyContribution: { before: 500, now: 0 },
      signals: ["Paused monthly contribution", "No login in 89 days", "Missed quarterly check-in"],
      riskScore: 86,
      riskLevel: "high",
      suggestedOutreach: "Short note on restarting contributions at a smaller amount after her job change.",
      status: "not contacted"
    },
    {
      id: "c002",
      name: "Jordan Alvarez",
      age: 31,
      clientSince: "2023-08-01",
      accountValue: 42750,
      lastLogin: "2026-10-21",
      lastMeeting: "2026-07-09",
      monthlyContribution: { before: 800, now: 400 },
      signals: ["Contribution cut in half", "Opened fee comparison page twice"],
      riskScore: 64,
      riskLevel: "medium",
      suggestedOutreach: "Send a one-page breakdown of fees vs. value, plus a home-buying savings plan.",
      status: "contacted"
    },
    {
      id: "c003",
      name: "Priya Natarajan",
      age: 24,
      clientSince: "2025-11-20",
      accountValue: 6200,
      lastLogin: "2026-11-25",
      lastMeeting: "2026-10-30",
      monthlyContribution: { before: 250, now: 250 },
      signals: [],
      riskScore: 18,
      riskLevel: "low",
      suggestedOutreach: "Congratulate her on hitting her first emergency-fund milestone.",
      status: "healthy"
    },
    {
      id: "c004",
      name: "Sam Okafor",
      age: 29,
      clientSince: "2022-05-15",
      accountValue: 31900,
      lastLogin: "2026-08-14",
      lastMeeting: "2026-02-03",
      monthlyContribution: { before: 600, now: 600 },
      signals: ["No meeting in 10 months", "Unread last 4 emails", "Withdrew $5,000"],
      riskScore: 78,
      riskLevel: "high",
      suggestedOutreach: "Offer a 15-minute call about student-loan payoff vs. investing.",
      status: "stayed"
    },
    {
      id: "c005",
      name: "Lena Brooks",
      age: 33,
      clientSince: "2024-01-09",
      accountValue: 55300,
      lastLogin: "2026-11-01",
      lastMeeting: "2026-06-22",
      monthlyContribution: { before: 1000, now: 1000 },
      signals: ["Updated address (possible move)"],
      riskScore: 41,
      riskLevel: "medium",
      suggestedOutreach: "Checklist for financial to-dos after moving to a new state.",
      status: "not contacted"
    }
  ]
};
