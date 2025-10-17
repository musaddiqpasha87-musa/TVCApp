alert('Musaddiq');

 // This script will run once the DOM is fully loaded.
        document.addEventListener('DOMContentLoaded', function() {
            // 1. Create a new <img> element
            var newImage = document.createElement('img');

            // 2. Set the src attribute to the image URL
            newImage.src = 'https://placehold.co/1536x400/orange/white'; // Replace with your image URL

            // 3. (Optional) Set other attributes like alt text, width, height
            newImage.alt = 'A dynamically added placeholder image';
            newImage.width = 1096;
            newImage.height = 150;

            // 4. Append the new image element to an existing element in the DOM
            //    In this example, we append it to the <body> element.
            document.body.appendChild(newImage);

            // You could also append it to a specific element by its ID:
            // var targetElement = document.getElementById('some-id');
            // targetElement.appendChild(newImage);
        });

