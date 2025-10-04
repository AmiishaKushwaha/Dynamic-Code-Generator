const quotes = [
  "The best way to predict the future is to create it. - Peter Drucker",
  "Do what you can, with what you have, where you are. - Theodore Roosevelt",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "Dream big. Start small. Act now. - Robin Sharma",
  "Happiness depends upon ourselves. - Aristotle",
  "Opportunities don't happen. You create them. - Chris Grosser",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "Discipline is the bridge between goals and accomplishment. - Jim Rohn",
  "Doubt kills more dreams than failure ever will. - Suzy Kassem",
  "If you want to lift yourself up, lift up someone else. - Booker T. Washington",
  "Fall seven times and stand up eight. - Japanese Proverb",
  "Do something today that your future self will thank you for. - Unknown",
  "Hardships often prepare ordinary people for an extraordinary destiny. - C.S. Lewis",
  "It always seems impossible until it's done. - Nelson Mandela",
  "Be yourself; everyone else is already taken. - Oscar Wilde",
  "Small steps in the right direction can turn out to be the biggest step of your life. - Unknown",
  "Don't be pushed by your problems. Be led by your dreams. - Ralph Waldo Emerson",
  "Knowledge is power, but character is more. - Unknown",
  "Your limitation—it's only your imagination. - Unknown"
];


function generateQuotes(){
const text = document.getElementById("quote");

const index = Math.floor (Math.random()*quotes.length);
text.textContent = quotes[index];
}

setInterval(generateQuotes,3000);