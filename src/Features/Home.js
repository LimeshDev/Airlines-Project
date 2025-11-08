const handleBookNow = () => {
  const ticketData = {
    name: "John Doe",
    contact: "9876543210",
    price: "₹25,000",
    airplaneNo: "FLY-9876",
    date: "2025-07-15",
    details: "Raipur to London | Departure: 10:00 AM | Arrival: 6:00 PM"
  };

  navigate('/ticket', { state: ticketData }); 
};
