import * as readline from "readline-sync";

// Deklarasi nama aplikasi
const APP_NAME: string = "Fast Cashier";

// Variabel status yang dapat berubah selama program berjalan
let isRunning: boolean = true;
let subTotal: number = 0;
let totalItemCount: number = 0;

// Tipe data untuk setiap item menu
type Items = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
};

// Array penampung data menu
const menuItems: Items[] = [];

// Logo ASCII aplikasi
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

// Meminta konfirmasi Ya/Tidak dari pengguna
function confirmAction(message: string): boolean {
  return readline.keyInYN(message) === true;
}

// Meminta dan memvalidasi input bilangan bulat positif
function promptPositiveInteger(
  promptText: string,
  errorText: string,
): number | null {
  const rawInput: string = readline.question(promptText);
  const parsedValue: number = Number(rawInput);

  if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
    console.log(errorText);
    return null;
  }

  return parsedValue;
}

// Menampilkan detail satu item menu
function displayItemDetail(item: Items): void {
  console.log(`ID        : ${item.id}`);
  console.log(`Nama Menu : ${item.name}`);
  console.log(`Harga     : Rp${item.price.toLocaleString("id-ID")}`);
  console.log(`Stok      : ${item.stock}`);
  console.log(`Category  : ${item.category}`);
}

// Menampilkan seluruh daftar item menu
function displayItemList(items: Items[]): void {
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (!item) {
      continue;
    }
    console.log("--------------------------------");
    displayItemDetail(item);
  }
  console.log("--------------------------------");
}

// Menampilkan daftar kategori unik yang tersedia
function displayCategories(headerTitle: string): void {
  if (menuItems.length === 0) {
    return;
  }

  const categories = menuItems
    .map((item) => item.category)
    .filter(
      (cat, i) => menuItems.findIndex((item) => item.category === cat) === i,
    );

  console.log(headerTitle);
  console.log("--------------------------------");
  for (const category of categories) {
    console.log(`• ${category}`);
  }
  console.log("--------------------------------\n");
}

// Menampilkan ringkasan satu item dalam bentuk tabel
function showItemTable(item: Items): void {
  console.table([
    {
      name: item.name,
      price: "Rp" + item.price.toLocaleString("id-ID"),
      stock: item.stock,
    },
  ]);
}

// Meminta dan memvalidasi jumlah pembelian terhadap stok toko
function getQuantity(selectedItem: Items): number | null {
  const quantity = promptPositiveInteger(
    "Masukkan jumlah yang ingin dibeli: ",
    "Jumlah tidak valid! Masukkan angka bulat lebih dari 0.\n",
  );
  if (quantity === null) {
    return null;
  }

  // Periksa apakah stok mencukupi
  if (quantity > selectedItem.stock) {
    console.log("Jumlah melebihi stok toko");
    return null;
  }

  return quantity;
}

// Memproses pesanan item, mengurangi stok, dan memperbarui total belanja
function processOrderItem(selectedItem: Items, quantity: number): void {
  const itemTotal: number = selectedItem.price * quantity;

  selectedItem.stock -= quantity;
  subTotal += itemTotal;
  totalItemCount += quantity;

  console.log(
    `Berhasil menambahkan ${quantity}x ${selectedItem.name} ke keranjang. (Subtotal sementara: Rp ${subTotal})\n`,
  );
}

// Menampilkan ringkasan akhir seluruh pesanan
function showOrderSummary(): void {
  console.log("\n========================================");
  console.log("           RINGKASAN PESANAN            ");
  console.log("========================================");
  console.log(`Total Item : ${totalItemCount}`);
  console.log(`Total Bayar: Rp ${subTotal}`);
  console.log("Terima kasih telah berbelanja!");

  // Reset total setelah ringkasan ditampilkan agar order berikutnya mulai dari nol
  subTotal = 0;
  totalItemCount = 0;
}

// Menangani alur pembuatan pesanan oleh pengguna
function createOrder(): void {
  console.log("\n========================================");
  console.log("                  MENU            ");
  console.log("========================================\n");

  if (menuItems.length > 0) {
    // Tampilkan daftar menu dan minta pilihan pengguna
    displayItemList(menuItems);
    const menuChoiceInput: string = readline.question(
      `\nMasukkan pilihan: (1-${menuItems.length}) / 0 untuk kembali / -1 untuk search: `,
    );
    const menuChoice: number = Number(menuChoiceInput);

    // Tangani pilihan kembali atau pencarian
    if (menuChoice == 0) {
      return;
    }

    if (menuChoice == -1) {
      searchItem();
      return;
    }

    // Validasi nomor menu yang dipilih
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

    // Ambil item yang dipilih dan cek ketersediaan stok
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

    // Tanya apakah pengguna ingin membeli menu lain
    const buyAgain: boolean = confirmAction(
      "Apakah anda ingin membeli menu lain? ",
    );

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

// Menampilkan semua item menu dan detail berdasarkan ID
function checkItem(): void {
  console.log("\n========== DAFTAR MENU ==========");

  if (menuItems.length === 0) {
    console.log("Menu sedang kosong. Belum ada item yang tersedia.\n");
    return;
  }

  displayItemList(menuItems);

  // Minta ID untuk melihat detail, kembali, atau mencari item
  const idInput: string = readline.question(
    "Masukkan ID menu untuk melihat detail (0: untuk kembali, -1: untuk search item): ",
  );
  const selectedId: number = Number(idInput);

  if (selectedId === 0) {
    console.log("Kembali ke menu utama.\n");
    return;
  }

  if (selectedId === -1) {
    searchItem();
    return;
  }

  // Validasi format ID
  if (!Number.isInteger(selectedId) || selectedId <= -1) {
    console.log("ID tidak valid! Masukkan angka yang benar.\n");
    return;
  }

  // Cari dan tampilkan detail item berdasarkan ID
  const foundItem = menuItems.find((item) => item.id === selectedId);

  if (foundItem) {
    console.log("\n========== DETAIL MENU ==========");
    displayItemDetail(foundItem);
    console.log("=================================\n");
  } else {
    console.log("Menu dengan ID tersebut tidak ditemukan.\n");
  }
}

// Menambahkan item menu baru ke dalam daftar
function addItem(): void {
  console.log("\n=================== TAMBAH MENU BARU ===================");

  // Input dan validasi nama menu baru
  const namaBaru: string = readline
    .question("• Masukkan nama menu baru: ")
    .trim();
  if (!namaBaru) {
    console.log("Nama menu tidak boleh kosong!\n");
    return;
  }

  // Input dan validasi harga serta stok awal
  const hargaBaru = promptPositiveInteger(
    "• Masukkan harga menu (Rp): ",
    "Harga tidak valid! Masukkan angka bulat lebih dari 0.\n",
  );
  if (hargaBaru === null) {
    return;
  }

  const stokBaru = promptPositiveInteger(
    "• Masukkan jumlah stok awal: ",
    "Stok tidak valid! Masukkan angka bulat lebih dari 0.\n",
  );
  if (stokBaru === null) {
    return;
  }

  // Tampilkan daftar kategori yang ada lalu minta input kategori baru
  displayCategories("\nCategory List / Buat Baru");

  const categoryBaru: string = readline
    .question("• Masukkan category yang ingin dimasukan: ")
    .trim();
  if (!categoryBaru) {
    console.log("Category menu tidak boleh kosong!\n");
    return;
  }

  // Buat ID otomatis dan simpan item baru ke array
  const idBaru: number =
    menuItems.length > 0
      ? Math.max(...menuItems.map((item) => item.id)) + 1
      : 1;

  const newItem: Items = {
    id: idBaru,
    name: namaBaru,
    price: hargaBaru,
    stock: stokBaru,
    category: categoryBaru,
  };

  menuItems.push(newItem);

  console.log(`Menu "${namaBaru}" berhasil ditambahkan!\n`);
  showItemTable(newItem);
}

// Menghapus item dari daftar menu berdasarkan ID
function deleteItem(): void {
  console.log("\n=================== HAPUS MENU ===================");

  if (menuItems.length === 0) {
    console.log("Menu sedang kosong. Tidak ada item yang dapat dihapus.\n");
    return;
  }

  displayItemList(menuItems);

  // Minta ID item yang akan dihapus
  const idInput: string = readline.question(
    "Masukkan ID menu yang ingin dihapus (0: untuk batal, -1: untuk search item): ",
  );
  const targetId: number = Number(idInput);

  if (targetId === 0) {
    console.log("Penghapusan dibatalkan. Kembali ke menu utama.\n");
    return;
  }

  if (targetId === -1) {
    searchItem();
    return;
  }

  if (!Number.isInteger(targetId) || targetId <= -1) {
    console.log("ID tidak valid! Masukkan angka yang benar.\n");
    return;
  }

  // Cari indeks item dan minta konfirmasi penghapusan
  const itemIndex: number = menuItems.findIndex((item) => item.id === targetId);
  if (itemIndex === -1) {
    console.log("Menu dengan ID tersebut tidak ditemukan.\n");
    return;
  }

  const targetItem = menuItems[itemIndex];
  const confirmDelete: boolean = confirmAction(
    `Apakah anda yakin ingin menghapus menu "${targetItem?.name}" (ID: ${targetItem?.id})? `,
  );

  if (!confirmDelete) {
    console.log("Penghapusan dibatalkan.\n");
    return;
  }

  // Hapus item dari array
  menuItems.splice(itemIndex, 1);
  console.log(`Menu "${targetItem?.name}" berhasil dihapus!\n`);
}

// Memperbarui data item menu yang sudah ada
function updateItem(): void {
  let updateAgain: boolean = false;

  console.log("\n=================== UPDATE MENU ===================\n");

  if (menuItems.length === 0) {
    console.log("Menu sedang kosong. Belum ada item yang tersedia.\n");
    return;
  }

  displayItemList(menuItems);

  // Minta ID item yang ingin diperbarui
  const inputId: number = Number(
    readline.question(
      "• Masukan ID yang ingin diupdate (0: untuk kembali, -1: untuk search item): ",
    ),
  );

  if (inputId === 0) {
    console.log("Berhasil keluar");
    return;
  }

  if (inputId === -1) {
    searchItem();
    return;
  }

  // Cari item berdasarkan ID
  const index: number = menuItems.findIndex((value) => value.id === inputId);
  if (index === -1) {
    console.log("ID tidak ditemukan coba lagi.");
    updateItem();
    return;
  }

  const item = menuItems[index];
  if (!item) {
    return;
  }

  // Perulangan pilihan atribut yang ingin diubah
  do {
    console.log(`
1. Nama
2. Harga
3. Stok
4. Kategori
5. Exit\n`);
    const inputUpdate: number = Number(
      readline.question("• Masukan data yang ingin diubah (1/2/3/4/5): "),
    );

    switch (inputUpdate) {
      // Ubah nama item
      case 1:
        const inputNama = readline
          .question(`• Berikan nilai yang diubah (${item.name}): `)
          .trim();

        if (inputNama.length === 0) {
          console.log("Nilai tidak boleh kosong! coba lagi.");
          updateAgain = true;
          break;
        }

        const confirmUpdateNama: boolean = confirmAction(
          `Apakah anda yakin ingin mengupdate menu "${item.name}" (ID: ${item.id})? `,
        );

        if (!confirmUpdateNama) {
          console.log("Pembaruan dibatalkan.\n");
          updateAgain = true;
          break;
        }

        item.name = inputNama;

        console.log(`Menu ID "${item.id}" berhasil diupdate!\n`);
        showItemTable(item);

        updateAgain = confirmAction("• Apakah ingin update menu lagi? ");
        break;

      // Ubah harga item
      case 2:
        const inputPrice: number = Number(
          readline.question(`• Berikan nilai yang diubah (${item.price}): `),
        );

        if (!Number.isInteger(inputPrice) || inputPrice <= 0) {
          console.log("Harga tidak valid! Masukkan angka bulat lebih dari 0.\n");
          updateAgain = true;
          break;
        }

        const confirmUpdateHarga: boolean = confirmAction(
          `Apakah anda yakin ingin mengupdate harga menjadi "${inputPrice}" (ID: ${item.id})? `,
        );

        if (!confirmUpdateHarga) {
          console.log("Pembaruan dibatalkan.\n");
          updateAgain = true;
          break;
        }

        item.price = inputPrice;

        console.log(`Menu ID "${item.id}" berhasil diupdate!\n`);
        showItemTable(item);

        updateAgain = confirmAction("• Apakah ingin update menu lagi? ");
        break;

      // Ubah stok item
      case 3:
        const inputStock: number = Number(
          readline.question(`• Berikan nilai yang diubah (${item.stock}): `),
        );

        
        if (!Number.isInteger(inputStock) || inputStock < 0) {
          console.log("Stok tidak valid! Masukkan angka bulat 0 atau lebih.\n");
          updateAgain = true;
          break;
        }

        const confirmUpdateStock: boolean = confirmAction(
          `Apakah anda yakin ingin mengupdate stok menjadi "${inputStock}" (ID: ${item.id})? `,
        );

        if (!confirmUpdateStock) {
          console.log("Pembaruan dibatalkan.\n");
          updateAgain = true;
          break;
        }

        item.stock = inputStock;

        console.log(`Menu ID "${item.id}" berhasil diupdate!\n`);
        showItemTable(item);

        updateAgain = confirmAction("Apakah ingin update menu lagi? ");
        break;

      // Ubah kategori item
      case 4:
        displayCategories("\nCategory List / Buat Baru");

        const inputCategory: string = readline
          .question(`• Berikan nilai yang diubah (${item.category}): `)
          .trim();

        if (!inputCategory) {
          console.log("Category tidak boleh kosong!\n");
          updateAgain = true;
          break;
        }

        const confirmCategory: boolean = confirmAction(
          `Apakah anda yakin ingin mengupdate category menjadi "${inputCategory}" (ID: ${item.id})? `,
        );

        if (!confirmCategory) {
          console.log("Pembaruan dibatalkan.\n");
          updateAgain = true;
          break;
        }

        item.category = inputCategory;

        console.log(`Menu ID "${item.id}" berhasil diupdate!\n`);
        showItemTable(item);

        updateAgain = confirmAction("• Apakah ingin update menu lagi? ");
        break;

      // Keluar dari menu pembaruan item saat ini
      case 5:
        console.log("Berhasil keluar");
        return;

      default:
        console.log("Pilihan tidak valid atau tidak ada coba lagi.");
        updateAgain = true;
        break;
    }
  } while (updateAgain);
}

// Mencari item menu berdasarkan nama dan opsional filter kategori
function searchItem(): void {
  let results: Items[];
  const inputSearch = readline
    .question("• Masukan nama yang ingin dicari: ")
    .trim();
  const inputFilterValidation = confirmAction(
    "• Apakah ingin menggunakan filter? ",
  );

  // Terapkan filter kategori jika dipilih oleh pengguna
  if (inputFilterValidation) {
    displayCategories("\nCategory List");

    const inputFilter = readline
      .question("• Masukan nama kategori yang ingin difilter: ")
      .trim()
      .toLowerCase();

    results = menuItems.filter((item) => {
      return (
        item.name.toLowerCase().includes(inputSearch.toLowerCase()) &&
        item.category.toLowerCase() === inputFilter
      );
    });
  } else {
    results = menuItems.filter((item) => {
      return item.name.toLowerCase().includes(inputSearch.toLowerCase());
    });
  }

  // Tampilkan hasil pencarian
  console.log("\nResults");

  if (results.length === 0) {
    console.log("Data tidak ditemukan.");
    return;
  }

  displayItemList(results);
}

// Titik masuk utama aplikasi
function main(): void {
  console.log(rawLogo);

  // Perulangan menu utama aplikasi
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

    // Jalankan fitur sesuai pilihan menu utama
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
