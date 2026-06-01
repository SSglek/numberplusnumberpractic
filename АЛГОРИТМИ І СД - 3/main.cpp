#include <iostream>
#include <cstdlib>
#include <ctime>

using namespace std;

// Оголошення типу елемента списку 
struct List_1 {
    int info;
    List_1 * next;
};

// Необхідні статичні змінні-вказівники 
List_1 * first = NULL, * last = NULL, * P, * Q;

// 1. Створення списку (за принципом стеку) з випадковими числами 
void CreateStack(int N, int min_val, int max_val) {
    first = NULL; // вказівник на перший вказує «в нікуди» 
    last = NULL;
    
    for (int i = 0; i < N; i++) {
        P = new List_1; // створюється новий елемент 
        P->info = min_val + rand() % (max_val - min_val + 1); // генерація замість cin
        
        P->next = first; // вказівник з нового елемента вказує туди, куди раніше вказував first 
        first = P;       // first переадресовується на новий елемент 
        
        // Для коректної роботи інших алгоритмів (вставки/видалення) фіксуємо останній елемент
        if (i == 0) {
            last = P;
        }
    }
    cout << "[+] Створено список-стек із " << N << " випадкових елементів.\n";
}

// 2. Перегляд елементів списку 
void PrintList() {
    P = first; // початок списку 
    if (!P) {
        cout << "Список порожній!" << endl;
        return;
    }
    
    cout << "Стан списку: ";
    while (P) { // рух, поки не кінець списку 
        cout << P->info << " -> "; // вивід значення інформаційного поля 
        P = P->next; // перехід на наступний елемент 
    }
    cout << "NULL\n";
}

// 3. Пошук усіх входжень елементів із заданим ключем 
void SearchAll(int X) {
    int k = 0; // лічильник кількості входжень 
    int i = 1; // ініціалізація поточної позиції 
    P = first; // початок списку 
    
    while (P) { // рух, поки не кінець списку 
        if (P->info == X) { // співпадання із цільовим значенням 
            cout << "елемент " << X << " є в позиції " << i << endl; 
            k++; 
        }
        P = P->next; // перехід на наступний елемент 
        i++; 
    }
    if (k) cout << "усього встановлено " << k << " входжень" << endl; 
    else cout << "список порожній чи цільового елемента немає" << endl; 
}

// 4. Вставка нового елемента в задану позицію списку 
void InsertAt(int Pos, int value) {
    Q = new List_1; // створення нового елемента 
    Q->info = value; 
    P = first; // початок списку 
    
    if (!P) { // вставка в порожній список 
        Q->next = NULL; 
        first = last = Q; 
        cout << "[+] Вставка в порожній список.\n";
    }
    else if (Pos <= 1) { // вставка на початок списку 
        Q->next = first; 
        first = Q; 
        cout << "[+] Вставка на початок.\n";
    }
    else { // вставка не на початок списку 
        while (P->next && Pos > 2) { // рух до цільової позиції 
            P = P->next; 
            Pos--; 
        }
        if (P->next) { // вставка в цільову позицію 
            Q->next = P->next; 
            P->next = Q; 
            cout << "[+] Вставка всередині списку.\n";
        }
        else { // вставка в кінець списку 
            Q->next = NULL; 
            last->next = Q; 
            last = Q; 
            cout << "[+] Вставка в кінець.\n";
        }
    }
}

// 5. Видалення елемента із заданим значенням інформаційного поля 
void DeleteByValue(int X) {
    P = first; // початок списку 
    if (P) { // список непорожній 
        if (P->info == X) { // видалення першого елемента 
            if (first == last) { // перший – єдиний у списку 
                first = last = NULL; 
                delete P; 
            }
            else { // перший – не єдиний у списку 
                first = first->next; 
                delete P; 
            }
            cout << "[-] Елемент " << X << " видалено.\n";
        }
        else { // видалення не першого елемента 
            while (P->next && P->next->info != X) { // рух до цільового елемента 
                P = P->next; 
            }
            if (P->next) { // цільовий елемент досягнутий 
                if (P->next == last) { // видалення останнього елемента 
                    P->next = NULL; 
                    delete last; 
                    last = P; 
                }
                else { // видалення всередині списку 
                    Q = P->next; 
                    P->next = Q->next; 
                    delete Q; 
                }
                cout << "[-] Елемент " << X << " видалено.\n";
            }
            else cout << "цільового елемента в списку немає" << endl; // [cite: 1151]
        }
    }
    else cout << "список порожній – видалення неможливе" << endl; // [cite: 1152]
}

int main() {
    system("chcp 65001 > nul");
    srand(time(0));
    
    int n, min_v, max_v;
    cout << "Введіть кількість елементів списку: ";
    cin >> n;
    cout << "Введіть мінімальне та максимальне значення через пробіл: ";
    cin >> min_v >> max_v;

    CreateStack(n, min_v, max_v);

    PrintList();

    int search_key;
    cout << "\nВведіть значення для пошуку всіх входжень: ";
    cin >> search_key;
    SearchAll(search_key);

    int insert_pos, insert_val;
    cout << "\nВведіть позицію та значення для вставки через пробіл: ";
    cin >> insert_pos >> insert_val;
    InsertAt(insert_pos, insert_val);
    PrintList();

    int delete_val;
    cout << "\nВведіть значення для видалення (видалиться перше входження): ";
    cin >> delete_val;
    DeleteByValue(delete_val);
    PrintList();

    return 0;
}