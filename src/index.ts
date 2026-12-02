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

      console.log(
        `${i + 1}. ${item?.name}      - Rp${item?.price.toLocaleString("id-ID")}         - QTY: ${item?.stock}`,
      );
    }

    // Prompt user for menu number input
    const menuChoiceInput: string = readline.question(
      `\nMasukkan pilihan: (1-${menuItems.length}): `,
    );
    const menuChoice: number = Number(menuChoiceInput);

    // Validate whether the input corresponds to a valid menu item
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

// read menu
function checkItem(): void {}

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
function updateItem(): void {}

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
2. Check Menu
3. Add Item Menu
4. Update Item Menu
5. Delete Item Menu
6. Exit
      `);

    const menuChoiceInput: string = readline.question(
      `Masukkan pilihan: (1-5): `,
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
        deleteItem();
        break;
      case 5:
        updateItem();
        break;
      case 6:
        console.log("Exit Successfully!");
        isRunning = false;
        break;
      default:
        console.log("Pilihan tidak valid! Silakan pilih nomor 1 sampai 4.\n");
        break;
    }
  }
}

main();
