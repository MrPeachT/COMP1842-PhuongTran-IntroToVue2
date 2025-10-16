const app = Vue.createApp({
    data() {
        return {
            product: 'Socks',
            image: './assets/images/socks_blue.jpg',
            inStock: true,
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                { id: 2234, color: 'green', image: './assets/images/socks_green.jpg' },
                { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg' }
            ],
            //Lesson 5: Challange: Display the available sizes for the product using a v-for directive
            sizes: ['Small', 'Medium', 'Large']
            //Lesson 5: Challange: Display the available sizes for the product using a v-for directive
        }
    }
})
