import type { TimelineData } from "@/components/timeline";

export const experience: TimelineData[] = [
  {
    title: "Jul'26 - Dec'26",
    content: [
      {
        title: "Software Engineer at Ethara AI",
        description:
          "Built 150+ benchmark tasks in Harbor format from real GitHub pull requests, each with a Docker environment, hidden tests and a reference fix. Ran two LLM coding agents several times per task with the OpenHands SDK, with every model call going through the harness's LLM bridge and each run graded automatically by the hidden tests and an LLM judge. Analysed the agent trajectories to compare the two models and find the step where each run went wrong.",
      },
    ],
  },
  {
    title: "Feb'26 - Jun'26",
    content: [
      {
        title: "LLM Post-Training Intern at Ethara AI",
        description:
          "Evaluated frontier LLM outputs for correctness, factual accuracy, reasoning quality and instruction adherence in RLHF and SFT workflows, and quality-checked prompt-response data for SFT training datasets.",
      },
    ],
  },
  {
    title: "Dec'25 - Feb'26",
    content: [
      {
        title: "Web Developer Intern at Vorombetech Solutions",
        description:
          "Built 10+ reusable UI components and service pages with React.js and Tailwind CSS, with responsive layouts across mobile, tablet and desktop.",
      },
    ],
  },
];

export const milestones: TimelineData[] = [
  ...experience,
  {
    title: "2025",
    content: [
      {
        title: "Completed my first freelance project",
        description: "Built a RAG based chatbot and integrated in a real estate website",
      },
    ],
  },
  {
    title: "2024",
    content: [
      {
        title: "Secured 3rd rank in Internal SIH (Smart India Hackathon)",
        description:
          "Ranked 3rd amongst 15 teams in Internal SIH held at GD Goenka University for project GyaanSetu",
      },
    ],
  },
];
