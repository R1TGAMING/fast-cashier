import * as readline from "readline-sync";

// Application name declaration
const APP_NAME: string = "Fast Cashier";

// Mutable state variables during program execution
let isRunning: boolean = true;
let subTotal: number = 0;
let totalItemCount: number = 0;

// Static menu data
const menuItems = [
  { id: 1, name: "Air Mineral", price: 3000, stock: 50 },
  { id: 2, name: "Teh Pucuk", price: 3000, stock: 50 },
  { id: 3, name: "Fruit Tea", price: 5000, stock: 50 },
  { id: 4, name: "Sosis So Nice", price: 2000, stock: 50 },
];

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

// Display application welcome banner to the terminal
function showBanner(): void {
  console.log(rawLogo);
  console.log("========================================");
  console.log(`   Selamat Datang di ${APP_NAME}!   `);
  console.log("========================================\n");
}

// Display all menu items in the menuItems array
function showMenu(): void {
  console.log("--- DAFTAR MENU ---");
  // Check if the menu is empty
  if (menuItems.length > 0) {
    for (let i = 0; i < menuItems.length; i++) {
      const item = menuItems[i];
      console.log(
        `${i + 1}. ${item?.name}      - Rp ${item?.price}         - QTY: ${item?.stock}`,
      );
    }
  } else {
    console.log("Menu Sedang Kosong");
  }
  console.log("------------------------\n");
}

// Prompt and validate menu selection from the user
function getMenuChoice() {
  // Prompt user for menu number input
  const menuChoiceInput: string = readline.question(
    `Masukkan nomor menu yang ingin dibeli (1-${menuItems.length}): `,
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
    return null;
  }

  // Store the selected item
  const selectedItem = menuItems[menuChoice - 1];

  if (!selectedItem) {
    console.log(
      `Menu tidak valid! Silakan pilih nomor 1 sampai ${menuItems.length}.\n`,
    );
    return null;
  }

  return selectedItem;
}

// Prompt and validate item quantity against store stock
function getQuantity(selectedItem: any): number | null {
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
function processOrderItem(selectedItem: any, quantity: number): void {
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

// Main application entry point
function main(): void {
  showBanner();
  showMenu();

  // Ordering loop
  while (isRunning) {
    const selectedItem = getMenuChoice();
    if (!selectedItem) {
      continue;
    }

    const quantity = getQuantity(selectedItem);
    if (quantity === null) {
      continue;
    }

    processOrderItem(selectedItem, quantity);

    // Ask if the user wants to buy another item
    const buyAgain: boolean = Boolean(
      readline.keyInYN("Apakah anda ingin membeli menu lain? "),
    );

    // If not, exit the loop
    if (!buyAgain) {
      isRunning = false;
    }
  }

  showOrderSummary();
}

main();
