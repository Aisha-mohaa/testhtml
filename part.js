

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>Aisha</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      font-family: 'Inter', sans-serif;
    }
  </style>
</head>
<body class="bg-white text-black font-sans">

  <!-- Header -->
 
<nav class="bg-white border-b shadow">
    <div class="container mx-auto px-4 py-4 flex justify-between items-center">
      <div class="text-xl font-bold">Aisha</div>
      <ul class="flex space-x-6 font-medium items-center">
        <li><a href="./home.html" class="hover:text-red-500">Home</a></li>
        <li><a href="./aboutme.html" class="hover:text-red-500">About me</a></li>
        <li><a href="./aboutjus.html" class="hover:text-red-500">About JUS</a></li>
        <li><a href="./xafada.html" class="hover:text-red-500">About xafada</a></li>
        <li><a href="./menu.html" class="hover:text-red-500">Main</a></li>

        <li><a href="./contact.html" class="hover:text-red-500">Contact</a></li>
        <li class="relative">
          <button id="dropdownButton" class="hover:text-red-500 focus:outline-none">Others</button>
          <ul id="dropdownMenu" class="absolute hidden bg-white shadow-lg rounded-md mt-2 py-2 w-40 z-50">
            <li><a href="./paractice6.html" class="block px-4 py-2 hover:bg-gray-100">Paractice 6</a></li>
            <li><a href="./paractice7.html" class="block px-4 py-2 hover:bg-gray-100">Paractice 7</a></li>
            <li><a href="./paractice8.html" class="block px-4 py-2 hover:bg-gray-100">Paractice 8</a></li>
             <li><a href="./paractice8.html" class="block px-4 py-2 hover:bg-gray-100">Paractice 9</a></li>
          <li><a href="./paractice8.html" class="block px-4 py-2 hover:bg-gray-100">Paractice 10</a></li>
            <li><a href="./part9.html" class="block px-4 py-2 hover:bg-gray-100">Part 9</a></li>
          </ul>
        </li>
      </ul>
    </div>
  </nav>
  <!-- JavaScript -->
  <script>
    const dropdownButton = document.getElementById('dropdownButton');
    const dropdownMenu = document.getElementById('dropdownMenu');

    dropdownButton.addEventListener('click', () => {
      dropdownMenu.classList.toggle('hidden');
    });

    // Optional: Close dropdown when clicking outside
    window.addEventListener('click', (e) => {
      if (!dropdownButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.add('hidden');
      }
    });
  </script>

</body>
</html>

  

  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <!-- Hero Section -->
    <section class="mt-8 md:mt-16 flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16">
      <!-- Text -->
      <div class="flex-1 max-w-xl text-center md:text-left">
        <h1 class="font-['Playfair_Display',serif] font-bold text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 sm:mb-6">
          Hi, Welcome
        </h1>
        <p class="text-base sm:text-lg md:text-xl leading-relaxed max-w-lg mx-auto md:mx-0">
          Welcome To <span class="text-green-600 font-semibold">Axmed Siyaad</span>.  
          If you need to know more detail <span class="text-green-600 font-semibold">About</span> this website, welcome!
        </p>
        <div class="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
          <button class="bg-yellow-400 text-black font-semibold px-6 py-2 rounded-md hover:bg-yellow-300 transition">
            Projects
          </button>
          <button class="border border-gray-400 text-gray-700 font-semibold px-6 py-2 rounded-md hover:bg-gray-100 transition">
            Contacts
          </button>
        </div>
      </div>
      <!-- Image -->
      <div class="flex-1 relative max-w-xs sm:max-w-sm md:max-w-md mx-auto md:mx-0">
        <img
          src="siyaad.jpg"
          alt=""
          class="w-full h-auto rounded-md"
          loading="lazy"
        >
        <div class="hidden md:block absolute -inset-6 bg-white-400 rounded-full -z-10"></div>
      </div>
    </section>

    <!-- Exercises Container -->
    <div class="mt-8 space-y-4"> <!-- Reduced overall spacing -->

      <!-- Exercise 6.1 -->
      <section class="grid md:grid-cols-2 gap-4 items-center bg-white p-4 rounded-md shadow-md exercise-section">
        <div class="space-y-1">
          <h2 class="font-extrabold text-lg md:text-xl">CHAPTER EXERCISE 9.1</h2>
          <p class="font-semibold text-gray-800 text-xs"> HALKAAN KA EEG  </p>
          
           <a href="/chapter9/9.1/index.html" class="inline-block mt-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-1 px-3 rounded-full transition focus:outline-none focus:ring-2 focus:ring-orange-400 text-xs">9.1 EXERCISE</a>
        </div>
        <div>
          <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/27eb215c-f7d3-4ea9-8973-70d216582a8d.png" 
               alt="Artistic statue with code lines overlay" 
               class="exercise-image rounded-md w-full">
        </div>
      </section>

      <!-- Exercise 6.2 -->
      <section class="grid md:grid-cols-2 gap-4 items-center bg-[#FDC435] rounded-md shadow-md exercise-section">
        <div>
          <img src="/birmade.jpg" 
               alt="Black and white image of a male statue" 
               class="exercise-image rounded-md w-full">
        </div>
        <div class="space-y-1 text-right md:text-left">
          <h2 class="font-extrabold text-lg md:text-xl"> CHAPTER EXERCISE 9.2</h2>
          <p class="font-semibold text-gray-800 text-xs"> HALKAAN KA EEG.</p>
          <a href="/chapter9/9.2/index.html" class="inline-block mt-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-1 px-3 rounded-full transition focus:outline-none focus:ring-2 focus:ring-orange-400 text-xs">9.2 EXERCISE</a>
        </div>
      </section>

      <!-- Exercise 6.3 -->
      <section class="grid md:grid-cols-2 gap-4 items-center bg-white p-4 rounded-md shadow-md exercise-section">
        <div class="space-y-1">
          <h2 class="font-extrabold text-lg md:text-xl">CHAPTER EXERCISE 9.3</h2>
          <p class="font-semibold text-gray-800 text-xs">HALKAAN KA EEG.</p>
          <a href="/chapter9/9.3/menu.html" class="inline-block mt-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-1 px-3 rounded-full transition focus:outline-none focus:ring-2 focus:ring-orange-400 text-xs">9.3 EXERCISE</a>
        </div>
        <div>
          <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/27eb215c-f7d3-4ea9-8973-70d216582a8d.png" 
               alt="Artistic statue with code lines overlay" 
               class="exercise-image rounded-md w-full">
        </div>
      </section>

      <!-- Exercise 6.4 -->
      <section class="grid md:grid-cols-2 gap-4 items-center bg-[#FDC435] rounded-md shadow-md exercise-section">
        <div>
          <img src="/jalalaqsi.jpeg" 
               alt="Black and white image of a male statue" 
               class="exercise-image rounded-md w-full">
        </div>
        <div class="space-y-1 text-right md:text-left">
          <h2 class="font-extrabold text-lg md:text-xl">CHAPTER EXERCISE 8.4</h2>
          <p class="font-semibold text-gray-800 text-xs">HALKAAN KA EEG.</p>
          <a href="/chapter9/9.4/menu2.html" class="inline-block mt-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-1 px-3 rounded-full transition focus:outline-none focus:ring-2 focus:ring-orange-400 text-xs">9.4 EXERCISE</a>
        </div>
      </section>

    
     

    </div> <!-- End of exercises container -->

    <!-- Footer -->
    <footer class="relative bg-[#f5b800] mt-8 pt-10 overflow-hidden"> <!-- Reduced top margin -->
      <div class="absolute -top-10 left-0 w-full h-20 bg-[#f7f9fc] rounded-t-[100%_50%]"></div>
      <div class="relative z-10 flex justify-center space-x-6 mb-4 text-black text-lg">
        <a aria-label="Instagram" class="hover:text-gray-800" href="#"><i class="fab fa-instagram"></i></a>
        <a aria-label="LinkedIn" class="hover:text-gray-800" href="#"><i class="fab fa-linkedin-in"></i></a>
        <a aria-label="Email" class="hover:text-gray-800" href="#"><i class="fas fa-envelope"></i></a>
      </div>
      <p class="text-[8px] text-center text-black opacity-50 relative z-10 pb-6">
        Madelyn Tornt 2021
      </p>
    </footer>

  </main>
</body>
</html>