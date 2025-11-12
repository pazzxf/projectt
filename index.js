new Vue({
    el: '#app',
    data() {
        return {
            name: '',
            phone: '',
            comment: ''
        }
    },
    methods: {
        sendForm() {
            if (!this.name || !this.phone || !this.comment) {
                alert('Заполните все поля!');
                return;
            }
            
            // Здесь можно добавить отправку данных на сервер
            console.log(`Имя: ${this.name}, Телефон: ${this.phone}, Комментарий: ${this.comment}`);
            alert('Форма успешно отправлена.');
        }
    }
});

new Vue({
    el: '#trash',
    data() {
        return {
            cart: [],   // Массив товаров в корзине
            showCart: false  // Флаг отображения окна корзины
        };
    },
    methods: {
        addToCart(product) {
            this.cart.push(product); // Добавляем товар в корзину
        }
    }
});