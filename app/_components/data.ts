interface UseCaseProps {
  title: string;
  image: string;
  imgColor?: string;
  buttonColor?: string;
  buttonHoverColor?: string;
  description: string;
}

export const useCaseList: UseCaseProps[] = [
  {
    title: "Gift Shopping",
    image: "/green-orange-gift.png",
    imgColor: "liftly-orange-500",
    buttonColor: "liftly-orange-600",
    buttonHoverColor: "liftly-orange-700",
    description:
      "Easily manage your holiday gift purchases without the stress of high-interest rates.",
  },
  {
    title: "Holiday Gatherings",
    image: "/holiday-gatherings.png",
    description:
      "Host memorable holiday events for family and friends with financial ease.",
  },
  {
    title: "Event Planning",
    image: "/event-planning.png",
    description:
      "Plan and execute festive events without worrying about interest costs.",
  },
  {
    title: "Family Celebrations",
    image: "/family-celebrations.png",
    description:
      "Celebrate special family moments with support from our zero-interest loans.",
  },
];
