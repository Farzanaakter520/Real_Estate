const properties = [
  {
    id: 1,
    title: "Modern Apartment",
    price: 120000,
    image: "https://imgs.search.brave.com/KgTFRKXqWKwdMFi-PbTVRxFDbV29KfVoyiHdg7CMSxo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTc4/ODMwNzE0L3Bob3Rv/L3doaXRlLW1vZGVy/bi1hcGFydG1lbnQt/aG91c2UuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWM3WlZD/eU9WYTI0ZDR3NVZ2/b21IcnY1WnUyby1F/T05uZ2JzMkthdXA0/eEU9",
    bedrooms: 3,
    bathrooms: 2,
    area: 1200,
    location: "Downtown",
    description: "Modern apartment with spacious living room and balcony."
  },
  {
    id: 2,
    title: "Luxury Villa",
    price: 250000,
    image: "https://imgs.search.brave.com/5uxITG50sqSGFuOzqIdFpvWwrA1XnCdbQn26TEbVK6k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMC8w/My8yMS8yMC8wMy9y/ZWFsLWVzdGF0ZS00/OTU1MDg3XzY0MC5q/cGc",
    bedrooms: 5,
    bathrooms: 4,
    area: 3500,
    location: "Suburb",
    description: "Luxury villa with private pool and garden."
  },
  {
    id: 3,
    title: "Cozy Cottage",
    price: 90000,
    image: "https://imgs.search.brave.com/0TM0hT2Oe0rZ_1tCoAbCLxVvgO4pVtYk8KKTjDIOw3E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c291dGhlcm5saXZp/bmcuY29tL3RobWIv/a2dTR0JMZ1VLS3Z6/X3QtaFc3ejNNbXlR/SW1RPS8xNTAweDAv/ZmlsdGVyczpub191/cHNjYWxlKCk6bWF4/X2J5dGVzKDE1MDAw/MCk6c3RyaXBfaWNj/KCkvU0wtMjA2M19n/cmFjZS1wYXJrLWNv/dHRhZ2UtYmRiODA2/NWYxOGNkNDM5NmEx/NzVjMTEyMzJiMWMy/YzQuanBn",
    bedrooms: 2,
    bathrooms: 1,
    area: 900,
    location: "Countryside",
    description: "Small cozy cottage perfect for a weekend getaway."
  },
  {
    id: 4,
    title: "Downtown Studio",
    price: 75000,
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bedrooms: 1,
    bathrooms: 1,
    area: 500,
    location: "City Center",
    description: "Compact studio apartment, ideal for singles."
  },
  {
    id: 5,
    title: "Suburban Family Home",
    price: 180000,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bedrooms: 4,
    bathrooms: 3,
    area: 2200,
    location: "Suburb",
    description: "Comfortable family home in a quiet neighborhood."
  },
  {
    id: 6,
    title: "Beachfront House",
    price: 320000,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bedrooms: 5,
    bathrooms: 4,
    area: 3000,
    location: "Beachside",
    description: "Beautiful house with ocean view and private beach access."
  },
  {
    id: 7,
    title: "Mountain Cabin",
    price: 110000,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bedrooms: 3,
    bathrooms: 2,
    area: 1300,
    location: "Mountains",
    description: "Rustic cabin surrounded by nature, perfect for retreats."
  },
  {
    id: 8,
    title: "Penthouse Suite",
    price: 450000,
    image: "https://imgs.search.brave.com/5Yyv3sFOF8VWOYv9SyUVXJdzDf84C0bYEEHf5UTX55I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE5/MzEyOTQ1Mi9waG90/by9sdXh1cnktaG91/c2Utd2l0aC1zd2lt/bWluZy1wb29sLWFu/ZC1wYWxtLXRyZWVz/LWluLWR1YmFpLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1M/NlEzNjJBZFBncklM/eHMwLUU0a2ZvZ0Uy/endFRXRwYVRTQXQy/YXc0RXZNPQ",
    bedrooms: 4,
    bathrooms: 3,
    area: 2800,
    location: "City Center",
    description: "Luxury penthouse with skyline views and modern amenities."
  },
  {
    id: 9,
    title: "Rustic Farmhouse",
    price: 95000,
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bedrooms: 3,
    bathrooms: 2,
    area: 1500,
    location: "Countryside",
    description: "Traditional farmhouse with large backyard and barn."
  },
  {
    id: 10,
    title: "Lakeview Residence",
    price: 210000,
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    location: "Lake Side",
    description: "Beautiful home with private dock and lake view."
  }
];

export default properties;
