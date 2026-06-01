using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace StoreApp
{
    public abstract class Product
    {
        public string Name { get; private set; }
        public string Code { get; private set; }
        public decimal Price { get; private set; }
        public int Quantity { get; private set; }

        public abstract string Category { get; }

        public Product(string name, string code, decimal price, int quantity)
        {
            Name = name;
            Code = code;
            Price = price;
            Quantity = quantity;
        }

        public void AddQuantity(int amount) => Quantity += amount;

        public bool ReduceQuantity(int amount)
        {
            if (Quantity >= amount) { Quantity -= amount; return true; }
            return false;
        }

        public virtual void Display()
        {
            Console.WriteLine($"[{Code}] {Name,-15} | Категорія: {Category,-12} | Ціна: {Price,6} грн | Склад: {Quantity} шт.");
        }
    }

    public class Electronics : Product
    {
        public override string Category => "Електроніка";
        public Electronics(string n, string c, decimal p, int q) : base(n, c, p, q) { }
    }

    public class Clothing : Product
    {
        public override string Category => "Одяг";
        public Clothing(string n, string c, decimal p, int q) : base(n, c, p, q) { }
    }

    public class Cosmetics : Product
    {
        public override string Category => "Косметика";
        public Cosmetics(string n, string c, decimal p, int q) : base(n, c, p, q) { }
    }

    public class Client
    {
        public string Name { get; set; }
        public string Address { get; set; }
        public string Contact { get; set; }

        public Client(string name, string address, string contact)
        {
            Name = name; Address = address; Contact = contact;
        }
    }

    public class Order
    {
        public Client Client { get; private set; }
        public Dictionary<Product, int> Items { get; private set; } = new Dictionary<Product, int>();
        public decimal TotalSum => Items.Sum(x => x.Key.Price * x.Value);

        public Order(Client client) => Client = client;

        public void AddItem(Product p, int qty) => Items[p] = qty;

        public void Print()
        {
            Console.WriteLine($"Замовлення для: {Client.Name} | Сума: {TotalSum} грн");
            foreach (var kp in Items)
                Console.WriteLine($"  -> {kp.Key.Name} x{kp.Value} шт.");
        }
    }

    public class Store
    {
        private List<Product> inventory = new List<Product>();
        private List<Order> orders = new List<Order>();

        public void AddProduct(Product p) => inventory.Add(p);
        public void RemoveProduct(string code) => inventory.RemoveAll(p => p.Code == code);
        public void Supply(string code, int qty) => inventory.FirstOrDefault(p => p.Code == code)?.AddQuantity(qty);

        public void ShowInventory()
        {
            Console.WriteLine("\n--- ПОТОЧНИЙ СТАН СКЛАДУ ---");
            inventory.ForEach(p => p.Display());
        }

        public void ProcessOrder(Client client, Dictionary<string, int> FormedOrder)
        {
            Order order = new Order(client);
            foreach (var item in FormedOrder)
            {
                var prod = inventory.FirstOrDefault(p => p.Code == item.Key);
                if (prod != null && prod.ReduceQuantity(item.Value))
                    order.AddItem(prod, item.Value);
                else if (prod != null)
                    Console.WriteLine($"Помилка: Немає [{prod.Name}] в такій кількості!");
            }
            if (order.Items.Count > 0) orders.Add(order);
        }

        public void ShowReport()
        {
            Console.WriteLine("\n================ ЗВІТ ПРО ПРОДАЖІ ================");
            Console.WriteLine($"Загальний виторг магазину: {orders.Sum(o => o.TotalSum)} грн");
            Console.WriteLine($"Всього успішних замовлень: {orders.Count}");
            Console.WriteLine("\nДеталізація замовлень:");
            orders.ForEach(o => o.Print());
            Console.WriteLine("==================================================");
        }
    }

    class Program
    {
        static void Main(string[] args)
        {
            Console.OutputEncoding = Encoding.UTF8;
            Store store = new Store();

            store.AddProduct(new Electronics("Смартфон", "E01", 12000m, 5));
            store.AddProduct(new Clothing("Худі", "C01", 1500m, 20));
            store.AddProduct(new Cosmetics("Крем", "M01", 450m, 15));
            store.ShowInventory();

            Client client1 = new Client("Олексій", "Київ", "0931112233");
            Client client2 = new Client("Марія", "Львів", "0954445566");

            var basket1 = new Dictionary<string, int> { { "E01", 1 }, { "C01", 2 } };
            store.ProcessOrder(client1, basket1);

            var basket2 = new Dictionary<string, int> { { "M01", 3 }, { "C01", 1 } };
            store.ProcessOrder(client2, basket2);

            store.Supply("E01", 10);

            store.ShowReport();
            store.ShowInventory();

            Console.ReadKey();
        }
    }
}