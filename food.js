const foodList = [
    { name: "Mie Ayam", category: "heavy", type: "indonesia", price: 15000 },
    { name: "Bakso", category: "heavy", type: "indonesia", price: 18000 },
    { name: "Nasi Goreng", category: "heavy", type: "indonesia", price: 20000 },
    { name: "Seblak", category: "heavy", type: "indonesia", price: 18000 },
    { name: "Soto Ayam", category: "heavy", type: "indonesia", price: 20000 },
    { name: "Ramen", category: "heavy", type: "japanese", price: 35000 },
    { name: "Sushi", category: "heavy", type: "japanese", price: 45000 },
    { name: "Kimbap", category: "heavy", type: "korean", price: 25000 },
    { name: "Tteokbokki", category: "snack", type: "korean", price: 22000 },
    { name: "Corndog", category: "snack", type: "korean", price: 18000 },
    { name: "French Fries", category: "snack", type: "western", price: 15000 },
    { name: "Dimsum", category: "snack", type: "chinese", price: 20000 },
    { name: "Pancake", category: "dessert", type: "western", price: 25000 },
    { name: "Mochi", category: "dessert", type: "japanese", price: 15000 },
    { name: "Cheesecake", category: "dessert", type: "western", price: 30000 },
    { name: "Matcha Latte", category: "drink", type: "japanese", price: 25000 },
    { name: "Thai Tea", category: "drink", type: "thai", price: 15000 },
    { name: "Chocolate Milk", category: "drink", type: "western", price: 18000 }
];

function chooseFood() {
    const category = document.getElementById("foodCategory").value;
    const type = document.getElementById("foodType").value;
    const budget = document.getElementById("foodBudget").value;

    let results = foodList.filter(food => {
        const categoryMatch = category === "all" || food.category === category;
        const typeMatch = type === "all" || food.type === type;
        const budgetMatch = budget === "all" || food.price <= Number(budget);

        return categoryMatch && typeMatch && budgetMatch;
    });

    if (results.length === 0) {
        document.getElementById("foodResult").innerHTML =
            "Belum ada rekomendasi yang cocok. Coba ubah filter kamu!";
        return;
    }

    const selected = results[Math.floor(Math.random() * results.length)];

    document.getElementById("foodResult").innerHTML = `
        <div class="food-result">🍜 ${selected.name}</div>
        <p>Estimasi harga: Rp${selected.price.toLocaleString("id-ID")}</p>
        <p>Sepertinya ini cocok untuk kamu hari ini! 💗</p>
    `;
}