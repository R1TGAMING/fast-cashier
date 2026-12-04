import * as readline from "readline-sync";

// Application name declaration
const APP_NAME: string = "Fast Cashier";

// Mutable state variables during program execution
let isRunning: boolean = true;
let subTotal: number = 0;
let totalItemCount: number = 0;

type Items = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

// Menu data
const menuItems: Items[] = [];

// Logo
const rawLogo = `
                      #########
                     #.+########
                     #--#++--..#
                         ###
               ########+-....... .-#
               #..# ++++++.--.++++.#             ++++++++   ++++    +++++++ --------
################..# -++++.---...++.+#            +++       ++-++   +++        ---
  ##............#.##.++++.----.++++.#            ++++++   ++  ++    ++++++    ---
    ##...........#.#.+++.++.-.+++++.##          +++     +++++++++       +++   --
       #######.....#.+++++.-........##          +++    +++     ++ ++++++++   ---
   ##### ######....## .###-.##.. ..-####
                #+..##..-+..###-......#.##       #####    ###    #####  ##   ## ### ###### ######
                ......##.....--#.####...#.##   ###       ####   ##     ###  ### ##  ##     ##   ##
        # ########+.....##.# ..-#.##....#..#   ##       ## ###   ####  #######  ## ######  ######
               ###..#+....#####.-.##.......#   ###  #  ####### ##  ### ##   ## ### ##     ### ##
                   ###.....#....-# #.....###     ###  ##    ### ####  ##   ### ##  ###### ##   ##
                       ###.#..####... ###+...#
                           #      #- #####
`;

// Prompt and validate item quantity against store stock
function getQuantity(selectedItem: Items): number | null {
  // Prompt for item quantity input
  const quantityInput: string = readline.question(
    "Masukkan jumlah yang ingin dibeli: ",
  );
  const quantity: number = Number(quantityInput);

  // Validate positive integer input
  if (!Number.isInteger(quantity) || quantity <= 0) {
    console.log("Jumlah tidak valid! Masukkan angka bulat lebih dari 0.\n");
    return null;
  }

  // Check if store stock is sufficient
  if (quantity > selectedItem.stock) {
    console.log("Jumlah melebihi stok toko");
    return null;
  }

  return quantity;
}

// Process item order, update stock, and add to shopping total
function processOrderItem(selectedItem: Items, quantity: number): void {
  // Calculate total price for the item
  const itemTotal: number = selectedItem.price * quantity;

  // Deduct purchased quantity from stock
  selectedItem.stock -= quantity;

  // Accumulate overall purchase totals
  subTotal += itemTotal;
  totalItemCount += quantity;

  // Display purchase confirmation
  console.log(
    `Berhasil menambahkan ${quantity}x ${selectedItem.name} ke keranjang. (Subtotal sementara: Rp ${subTotal})\n`,
  );
}

// Display final order summary
function showOrderSummary(): void {
  console.log("\n========================================");
  console.log("           RINGKASAN PESANAN            ");
  console.log("========================================");
  console.log(`Total Item : ${totalItemCount}`);
  console.log(`Total Bayar: Rp ${subTotal}`);
  console.log("Terima kasih telah berbelanja!");
}

function createOrder(): void {
  console.log("\n========================================");
  console.log("                  MENU            ");
  console.log("========================================\n");

  // Check if the menu is empty
  if (menuItems.length > 0) {
    for (let i = 0; i < menuItems.length; i++) {
      const item = menuItems[i];
      console.log("--------------------------------");
      console.log(`ID        : ${item?.id}`);
      console.log(`Nama Menu : ${item?.name}`);
      console.log(`Harga     : Rp${item?.price.toLocaleString("id-ID")}`);
      console.log(`Stok      : ${item?.stock}`);
    }
    console.log("--------------------------------");

    // Prompt user for menu number input
    const menuChoiceInput: string = readline.question(
      `\nMasukkan pilihan: (1-${menuItems.length}) / 0 untuk kembali: `,
    );
    const menuChoice: number = Number(menuChoiceInput);

    // Validate whether the input corresponds to a valid menu item

    if (menuChoice == 0) {
      return;
    }

    if (
      !Number.isInteger(menuChoice) ||
      menuChoice < 1 ||
      menuChoice > menuItems.length
    ) {
      console.log(
        `Menu tidak valid! Silakan pilih nomor 1 sampai ${menuItems.length}.\n`,
      );
      createOrder();
      return;
    }

    // Store the selected item
    const selectedItem = menuItems[menuChoice - 1];
    if (!selectedItem) {
      console.log(
        `Menu tidak valid! Silakan pilih nomor 1 sampai ${menuItems.length}.\n`,
      );
      createOrder();
      return;
    }

    if (selectedItem.stock <= 0) {
      console.log("Stok item ini sudah habis!\n");
    } else {
      const quantity = getQuantity(selectedItem);

      if (quantity !== null) {
        processOrderItem(selectedItem, quantity);
      }
    }

    // Ask if the user wants to buy another item
    const buyAgain: boolean =
      readline.keyInYN("Apakah anda ingin membeli menu lain? ") === true;

    // If not, exit the loop
    if (!buyAgain) {
      showOrderSummary();
    } else {
      createOrder();
    }
  } else {
    console.log("Menu Sedang Kosong");
  }
  console.log("------------------------\n");
}

// read menu: display all menu items and search details by ID
function checkItem(): void {
  console.log("\n========== DAFTAR MENU ==========");

  // check whether the menu is empty
  if (menuItems.length === 0) {
    console.log("Menu sedang kosong. Belum ada item yang tersedia.\n");
    return;
  }

  // Display all menu items
  for (const item of menuItems) {
    console.log("--------------------------------");
    console.log(`ID        : ${item.id}`);
    console.log(`Nama Menu : ${item.name}`);
    console.log(`Harga     : Rp${item.price.toLocaleString("id-ID")}`);
    console.log(`Stok      : ${item.stock}`);
  }
  console.log("--------------------------------");

  // Ask for an ID to display menu details
  const idInput: string = readline.question(
    "Masukkan ID menu untuk melihat detail (0 untuk kembali): ",
  );
  const selectedId: number = Number(idInput);

  // Return to the main menu
  if (selectedId === 0) {
    console.log("Kembali ke menu utama.\n");
    return;
  }

  // Validate ID input
  if (!Number.isInteger(selectedId) || selectedId < 0) {
    console.log("ID tidak valid! Masukkan angka yang benar.\n");
    return;
  }

  // Find menu item by ID
  const foundItem = menuItems.find((item) => item.id === selectedId);

  // Display the selected menu details
  if (foundItem) {
    console.log("\n========== DETAIL MENU ==========");
    console.log(`ID        : ${foundItem.id}`);
    console.log(`Nama Menu : ${foundItem.name}`);
    console.log(`Harga     : Rp${foundItem.price.toLocaleString("id-ID")}`);
    console.log(`Stok      : ${foundItem.stock}`);
    console.log("=================================\n");
  } else {
    console.log("Menu dengan ID tersebut tidak ditemukan.\n");
  }
}

// add item into brackets
function addItem(): void {
  console.log("\n=================== TAMBAH MENU BARU ===================");

  const namaBaru: string = readline
    .question("• Masukkan nama menu baru: ")
    .trim();
  if (!namaBaru) {
    console.log("Nama menu tidak boleh kosong!\n");
    return;
  }

  const hargaStr: string = readline.question("• Masukkan harga menu (Rp): ");
  const hargaBaru: number = Number(hargaStr);
  if (!Number.isInteger(hargaBaru) || hargaBaru <= 0) {
    console.log("Harga tidak valid! Masukkan angka bulat lebih dari 0.\n");
    return;
  }

  const stokStr: string = readline.question("• Masukkan jumlah stok awal: ");
  const stokBaru: number = Number(stokStr);
  if (!Number.isInteger(stokBaru) || stokBaru <= 0) {
    console.log("Stok tidak valid! Masukkan angka bulat lebih dari 0.\n");
    return;
  }

  // Sesuaikan "Items" atau "itemMenu" mengikuti nama array di bagian atas file
  const idBaru: number =
    menuItems.length > 0
      ? Math.max(...menuItems.map((item) => item.id)) + 1
      : 1;

  menuItems.push({
    id: idBaru,
    name: namaBaru,
    price: hargaBaru,
    stock: stokBaru,
  });

  console.log(`Menu "${namaBaru}" berhasil ditambahkan!\n`);
  console.table([
    {
      name: namaBaru,
      price: "Rp" + hargaBaru.toLocaleString("id-ID"),
      stock: stokBaru,
    },
  ]);
}

// delete item into brackets
function deleteItem(): void {}

// update item into brackets
function updateItem(): void {
  let updateAgain: boolean = false;

  console.log("\n=================== UPDATE MENU ===================\n");

  // check whether the menu is empty
  if (menuItems.length === 0) {
    console.log("Menu sedang kosong. Belum ada item yang tersedia.\n");
    return;
  }

  for (let i = 0; i < menuItems.length; i++) {
    const item = menuItems[i];
    console.log("--------------------------------");
    console.log(`ID        : ${item?.id}`);
    console.log(`Nama Menu : ${item?.name}`);
    console.log(`Harga     : Rp${item?.price.toLocaleString("id-ID")}`);
    console.log(`Stok      : ${item?.stock}`);
  }
  console.log("--------------------------------\n");

  const inputId: number = Number(
    readline.question("• Masukan ID yang ingin diupdate (0: untuk kembali): "),
  );

  if (inputId === 0) {
    console.log("Berhasil keluar");
    return;
  }

  const index: number = menuItems.findIndex((value) => value.id === inputId);

  if (index === -1) {
    console.log("ID tidak ditemukan coba lagi.");
    updateItem();
  }

  const item = menuItems[index];

  do {
    console.log(`
1. Nama
2. Harga
3. Stok
4. Exit\n`);
    const inputUpdate: number = Number(
      readline.question("• Masukan data yang ingin diubah (1/2/3): "),
    );

    switch (inputUpdate) {
      case 1:
        const inputNama = readline.question(
          `• Berikan nilai yang diubah (${item?.name}): `,
        );

        if (inputNama.length === 0) {
          console.log("Nilai tidak boleh kosong! coba lagi.");
          updateAgain = true;
          break;
        }

        item!.name = inputNama;

        console.log(`Menu ID "${item?.id}" berhasil diupdate!\n`);
        console.table([
          {
            name: item?.name,
            price: "Rp" + item?.price.toLocaleString("id-ID"),
            stock: item?.stock,
          },
        ]);

        updateAgain =
          readline.keyInYN("• Apakah ingin update menu lagi? ") === true;

        break;
      case 2:
        const inputPrice: number = Number(
          readline.question(`• Berikan nilai yang diubah (${item?.price}): `),
        );

        if (inputPrice) item!.price = inputPrice;

        console.log(`Menu ID "${item?.id}" berhasil diupdate!\n`);
        console.table([
          {
            name: item?.name,
            price: "Rp" + item?.price.toLocaleString("id-ID"),
            stock: item?.stock,
          },
        ]);

        updateAgain =
          readline.keyInYN("• Apakah ingin update menu lagi? ") === true;

        break;
      case 3:
        const inputStock: number = Number(
          readline.question(`• Berikan nilai yang diubah (${item?.stock}): `),
        );

        item!.stock = inputStock;

        console.log(`Menu ID "${item?.id}" berhasil diupdate!\n`);
        console.table([
          {
            name: item?.name,
            price: "Rp" + item?.price.toLocaleString("id-ID"),
            stock: item?.stock,
          },
        ]);

        updateAgain =
          readline.keyInYN("Apakah ingin update menu lagi? ") === true;

        break;
      case 4:
        console.log("Berhasil keluar");
        updateItem();
        break;
      default:
        console.log("Pilihan tidak valid atau tidak ada coba lagi.");
        updateAgain = true;
        break;
    }
  } while (updateAgain);
}

// Main application entry point
function main(): void {
  console.log(rawLogo);

  // Ordering loop
  while (isRunning) {
    console.log("========================================");
    console.log(`   Selamat Datang di ${APP_NAME}!   `);
    console.log("========================================");

    console.log(`
1. Order
2. Check Item
3. Add Item Menu
4. Update Item Menu
5. Delete Item Menu
6. Exit
      `);

    const menuChoiceInput: string = readline.question(
      `Masukkan pilihan: (1-6): `,
    );
    const menuChoice: number = Number(menuChoiceInput);

    switch (menuChoice) {
      case 1:
        createOrder();
        break;
      case 2:
        checkItem();
        break;
      case 3:
        addItem();
        break;
      case 4:
        updateItem();
        break;
      case 5:
        deleteItem();
        break;
      case 6:
        console.log("Exit Successfully!");
        isRunning = false;
        break;
      default:
        console.log("Pilihan tidak valid! Silakan pilih nomor 1 sampai 6.\n");
        break;
    }
  }
}

main();
