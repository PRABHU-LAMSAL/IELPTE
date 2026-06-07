import type { Question, ReadingPassage } from "@/types";

export const readingTestMeta = {
  id: "reading-01",
  title: "Academic Reading — Mock Test 1",
  durationMinutes: 60,
  totalQuestions: 10,
};

export const readingPassages: ReadingPassage[] = [
  {
    id: 1,
    title: "The History of Urban Green Spaces",
    content: `Urban green spaces have played a vital role in city planning for centuries. In the 19th century, industrialisation led to overcrowded cities with poor air quality and limited recreational areas. Reformers such as Frederick Law Olmsted advocated for public parks as essential infrastructure for public health.

Central Park in New York, designed by Olmsted and Calvert Vaux, became a model for urban parks worldwide. These spaces were intended not only for leisure but also to improve mental wellbeing and social cohesion among diverse urban populations.

Today, urban planners recognise that green spaces contribute to biodiversity, reduce the urban heat island effect, and improve stormwater management. Cities like Singapore and Copenhagen have integrated green corridors and rooftop gardens into their development strategies, demonstrating that sustainable urban design can coexist with economic growth.

Research conducted by the World Health Organization suggests that residents living within 300 metres of a green space report significantly lower levels of stress and higher rates of physical activity. As global urbanisation continues, the challenge for policymakers is to ensure equitable access to these benefits across all socioeconomic groups.`,
  },
];

export const readingQuestions: Question[] = [
  {
    id: 1,
    passageId: 1,
    questionText:
      "According to the passage, what was one reason reformers advocated for public parks in the 19th century?",
    options: [
      {
        id: "a",
        label: "A",
        text: "To increase property values in industrial districts",
      },
      {
        id: "b",
        label: "B",
        text: "To improve public health in overcrowded cities",
      },
      {
        id: "c",
        label: "C",
        text: "To attract tourists to major urban centres",
      },
      {
        id: "d",
        label: "D",
        text: "To reduce the cost of city infrastructure",
      },
    ],
    correctAnswerId: "b",
  },
  {
    id: 2,
    passageId: 1,
    questionText:
      "Central Park is mentioned in the passage as an example of:",
    options: [
      {
        id: "a",
        label: "A",
        text: "a failed urban planning experiment",
      },
      {
        id: "b",
        label: "B",
        text: "a model for parks in other cities",
      },
      {
        id: "c",
        label: "C",
        text: "the first rooftop garden in America",
      },
      {
        id: "d",
        label: "D",
        text: "a private estate converted for public use",
      },
    ],
    correctAnswerId: "b",
  },
  {
    id: 3,
    passageId: 1,
    questionText:
      "Which of the following is NOT listed as a benefit of modern urban green spaces?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Supporting biodiversity",
      },
      {
        id: "b",
        label: "B",
        text: "Reducing the urban heat island effect",
      },
      {
        id: "c",
        label: "C",
        text: "Increasing industrial productivity",
      },
      {
        id: "d",
        label: "D",
        text: "Improving stormwater management",
      },
    ],
    correctAnswerId: "c",
  },
  {
    id: 4,
    passageId: 1,
    questionText:
      "The WHO research mentioned in the passage found that people near green spaces have:",
    options: [
      {
        id: "a",
        label: "A",
        text: "higher stress levels and less exercise",
      },
      {
        id: "b",
        label: "B",
        text: "lower stress and more physical activity",
      },
      {
        id: "c",
        label: "C",
        text: "no significant difference in wellbeing",
      },
      {
        id: "d",
        label: "D",
        text: "increased rates of respiratory illness",
      },
    ],
    correctAnswerId: "b",
  },
  {
    id: 5,
    passageId: 1,
    questionText:
      "What challenge do policymakers face according to the final paragraph?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Eliminating all industrial zones from cities",
      },
      {
        id: "b",
        label: "B",
        text: "Ensuring fair access to green spaces for all groups",
      },
      {
        id: "c",
        label: "C",
        text: "Reducing the size of existing urban parks",
      },
      {
        id: "d",
        label: "D",
        text: "Convincing residents to relocate to rural areas",
      },
    ],
    correctAnswerId: "b",
  },
  {
    id: 6,
    passageId: 1,
    questionText:
      "Frederick Law Olmsted is described in the passage as:",
    options: [
      {
        id: "a",
        label: "A",
        text: "an industrial factory owner",
      },
      {
        id: "b",
        label: "B",
        text: "a reformer who supported public parks",
      },
      {
        id: "c",
        label: "C",
        text: "a WHO health researcher",
      },
      {
        id: "d",
        label: "D",
        text: "the mayor of Copenhagen",
      },
    ],
    correctAnswerId: "b",
  },
  {
    id: 7,
    passageId: 1,
    questionText:
      "Singapore and Copenhagen are cited to show that:",
    options: [
      {
        id: "a",
        label: "A",
        text: "green design can work alongside economic growth",
      },
      {
        id: "b",
        label: "B",
        text: "only wealthy nations can afford urban parks",
      },
      {
        id: "c",
        label: "C",
        text: "rooftop gardens are ineffective in cold climates",
      },
      {
        id: "d",
        label: "D",
        text: "urbanisation has stopped in developed countries",
      },
    ],
    correctAnswerId: "a",
  },
  {
    id: 8,
    passageId: 1,
    questionText:
      "The passage suggests that 19th-century cities suffered from:",
    options: [
      {
        id: "a",
        label: "A",
        text: "too many recreational facilities",
      },
      {
        id: "b",
        label: "B",
        text: "overcrowding and poor air quality",
      },
      {
        id: "c",
        label: "C",
        text: "excessive green space coverage",
      },
      {
        id: "d",
        label: "D",
        text: "a lack of industrial development",
      },
    ],
    correctAnswerId: "b",
  },
  {
    id: 9,
    passageId: 1,
    questionText:
      "According to the passage, green spaces were designed to improve:",
    options: [
      {
        id: "a",
        label: "A",
        text: "mental wellbeing and social cohesion",
      },
      {
        id: "b",
        label: "B",
        text: "international trade relations",
      },
      {
        id: "c",
        label: "C",
        text: "agricultural output in cities",
      },
      {
        id: "d",
        label: "D",
        text: "military defence capabilities",
      },
    ],
    correctAnswerId: "a",
  },
  {
    id: 10,
    passageId: 1,
    questionText:
      "The main purpose of the passage is to:",
    options: [
      {
        id: "a",
        label: "A",
        text: "criticise modern urban development",
      },
      {
        id: "b",
        label: "B",
        text: "describe the role and benefits of urban green spaces",
      },
      {
        id: "c",
        label: "C",
        text: "compare New York and Singapore",
      },
      {
        id: "d",
        label: "D",
        text: "argue against global urbanisation",
      },
    ],
    correctAnswerId: "b",
  },
];
