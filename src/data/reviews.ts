export interface CustomerReview {
    name: string;
    quote: string;
    rating: number;
  }
  
  export const googleReviews = {
    rating: 5.0,
    count: 220,
    url: "https://www.google.com/maps/search/?api=1&query=Birdsall%27s+Auto+Works+109+New+St+Athens+PA",
  };
  
  export const reviews: CustomerReview[] = [
    {
      name: "Steve Fisher",
      rating: 5,
      quote:
        "Guys were great to work with, answered my many questions and did a thorough repair. I had several parts that were backordered but they searched around and found them at dealerships. Also, excellent paint job and that’s difficult to find these days.",
    },
    {
      name: "Karen Fraley",
      rating: 5,
      quote:
        "Birdsall's is the best. I was given a date for dropping off my jeep for repair and estimated completion. They nailed it! Car was done when promised. I hear nightmare stories of other body shops in our area. The repair is beautiful! Vehicle looks like new!",
    },
    {
      name: "Jan Lee",
      rating: 5,
      quote:
        "Birdsall’s are great to work with. They are very knowledgeable, honest and communicative. I had a great experience with them as they repaired my car that has been vandalized.",
    },
    {
      name: "Elaine Pierson",
      rating: 5,
      quote:
        "I received excellent service, everything was well explained, and advised as to price and how my vehicle would be repaired correctly.",
    },
    {
      name: "Rhonda Hunsinger",
      rating: 5,
      quote:
        "I can’t say enough good things about Birdsall’s Auto Work! My Kia Seltos was hit at an intersection in an accident that was completely not my fault, and I brought it to Birdsall’s to get it repaired. They did an absolutely amazing job!",
    },
    {
      name: "Bonnie Brown",
      rating: 5,
      quote:
        "I can't thank them enough!! They definitely take care of their customers. The work done on my car was in a very timely manner and it looks even better than before! Thank you Birdsall's! I'll return every time.",
    },
    {
      name: "Rianna Powers",
      rating: 5,
      quote:
        "From start to finish, the staff demonstrated the highest level of professionalism and courtesy, making the entire experience smooth and pleasant.",
    },
  ];