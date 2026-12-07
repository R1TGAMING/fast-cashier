import * as readline from "readline-sync";

// Deklarasi nama aplikasi
const APP_NAME: string = "Fast Cashier";

// Variabel status yang dapat berubah selama program berjalan
let isRunning: boolean = true;
let subTotal: number = 0;
let totalItemCount: number = 0;

type Items = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
};

// Data menu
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

// Meminta dan memvalidasi jumlah item terhadap stok toko
function getQuantity(selectedItem: Items): number | null {
  // Meminta input jumlah item
  const quantityInput: string = readline.question(
    "Masukkan jumlah yang ingin dibeli: ",
  );
  const quantity: number = Number(quantityInput);

  // Validasi input harus berupa bilangan bulat positif
  if (!Number.isInteger(quantity) || quantity <= 0) {
    console.log("Jumlah tidak valid! Masukkan angka bulat lebih dari 0.\n");
    return null;
  }

  // Periksa apakah stok toko mencukupi
  if (quantity > selectedItem.stock) {
    console.log("Jumlah melebihi stok toko");
    return null;
  }

  return quantity;
}

// Memproses pesanan item, memperbarui stok, dan menambahkan ke total belanja
function processOrderItem(selectedItem: Items, quantity: number): void {
  // Hitung total harga untuk item tersebut
  const itemTotal: number = selectedItem.price * quantity;

  // Kurangi stok sesuai jumlah yang dibeli
  selectedItem.stock -= quantity;

  // Akumulasikan total keseluruhan pembelian
  subTotal += itemTotal;
  totalItemCount += quantity;

  // Tampilkan konfirmasi pembelian
  console.log(
    `Berhasil menambahkan ${quantity}x ${selectedItem.name} ke keranjang. (Subtotal sementara: Rp ${subTotal})\n`,
  );
}

// Menampilkan ringkasan akhir pesanan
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

  // Periksa apakah menu kosong
  if (menuItems.length > 0) {
    for (let i = 0; i < menuItems.length; i++) {
      const item = menuItems[i];
      console.log("--------------------------------");
      console.log(`ID        : ${item?.id}`);
      console.log(`Nama Menu : ${item?.name}`);
      console.log(`Harga     : Rp${item?.price.toLocaleString("id-ID")}`);
      console.log(`Stok      : ${item?.stock}`);
      console.log(`Category  : ${item?.category}`);
    }
    console.log("--------------------------------");

    // Meminta input nomor menu dari pengguna
    const menuChoiceInput: string = readline.question(
      `\nMasukkan pilihan: (1-${menuItems.length}) / 0 untuk kembali / -1 untuk search: `,
    );
    const menuChoice: number = Number(menuChoiceInput);

    // Validasi apakah input sesuai dengan item menu yang valid

    if (menuChoice == 0) {
      return;
    }

    if (menuChoice == -1) {
      searchItem();
      return;
    }

    if (
      !Number.isInteger(menuChoice) ||
      menuChoice <= -1 ||
      menuChoice > menuItems.length
    ) {
      console.log(
        `Menu tidak valid! Silakan pilih nomor 1 sampai ${menuItems.length}.\n`,
      );
      createOrder();
      return;
    }

    // Simpan item yang dipilih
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

    // Tanya apakah pengguna ingin membeli item lain
    const buyAgain: boolean =
      readline.keyInYN("Apakah anda ingin membeli menu lain? ") === true;

    // Jika tidak, keluar dari perulangan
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

// Baca menu: tampilkan semua item menu dan cari detail berdasarkan ID
function checkItem(): void {
  console.log("\n========== DAFTAR MENU ==========");

  // Periksa apakah menu kosong
  if (menuItems.length === 0) {
    console.log("Menu sedang kosong. Belum ada item yang tersedia.\n");
    return;
  }

  // Tampilkan semua item menu
  for (const item of menuItems) {
    console.log("--------------------------------");
    console.log(`ID        : ${item.id}`);
    console.log(`Nama Menu : ${item.name}`);
    console.log(`Harga     : Rp${item.price.toLocaleString("id-ID")}`);
    console.log(`Stok      : ${item.stock}`);
    console.log(`Category  : ${item.category}`);
  }
  console.log("--------------------------------");

  // Minta ID untuk menampilkan detail menu
  const idInput: string = readline.question(
    "Masukkan ID menu untuk melihat detail (0: untuk kembali, -1: untuk search item): ",
  );
  const selectedId: number = Number(idInput);

  // Kembali ke menu utama
  if (selectedId === 0) {
    console.log("Kembali ke menu utama.\n");
    return;
  }

  if (selectedId === -1) {
    searchItem();
    return;
  }

  // Validasi input ID
  if (!Number.isInteger(selectedId) || selectedId <= -1) {
    console.log("ID tidak valid! Masukkan angka yang benar.\n");
    return;
  }

  // Cari item menu berdasarkan ID
  const foundItem = menuItems.find((item) => item.id === selectedId);

  // Tampilkan detail menu yang dipilih
  if (foundItem) {
    console.log("\n========== DETAIL MENU ==========");
    console.log(`ID        : ${foundItem.id}`);
    console.log(`Nama Menu : ${foundItem.name}`);
    console.log(`Harga     : Rp${foundItem.price.toLocaleString("id-ID")}`);
    console.log(`Stok      : ${foundItem.stock}`);
    console.log(`Category  : ${foundItem.category}`);
    console.log("=================================\n");
  } else {
    console.log("Menu dengan ID tersebut tidak ditemukan.\n");
  }
}

// Tambah item ke dalam daftar menu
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

  if (menuItems.length !== 0) {
    const categories = menuItems
      .map((item) => item.category)
      .filter(
        (cat, i) => menuItems.findIndex((item) => item.category === cat) === i,
      );

    console.log("\nCategory List / Buat Baru");
    console.log("--------------------------------");
    for (const category of categories) {
      console.log(`• ${category}`);
    }
    console.log("--------------------------------\n");
  }

  const categoryBaru: string = readline
    .question("• Masukkan category yang ingin dimasukan: ")
    .trim();
  if (!categoryBaru) {
    console.log("Category menu tidak boleh kosong!\n");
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
    category: categoryBaru,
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

// Hapus item dari daftar menu berdasarkan ID
function deleteItem(): void {
  console.log("\n=================== HAPUS MENU ===================");

  // Periksa apakah daftar menu kosong
  if (menuItems.length === 0) {
    console.log("Menu sedang kosong. Tidak ada item yang dapat dihapus.\n");
    return;
  }

  // Tampilkan daftar menu yang tersedia
  for (const item of menuItems) {
    console.log("--------------------------------");
    console.log(`ID        : ${item.id}`);
    console.log(`Nama Menu : ${item.name}`);
    console.log(`Harga     : Rp${item.price.toLocaleString("id-ID")}`);
    console.log(`Stok      : ${item.stock}`);
    console.log(`Category  : ${item.category}`);
  }
  console.log("--------------------------------");

  // Minta ID menu yang ingin dihapus
  const idInput: string = readline.question(
    "Masukkan ID menu yang ingin dihapus (0: untuk batal, -1: untuk search item): ",
  );
  const targetId: number = Number(idInput);

  // Batalkan dan kembali ke menu utama
  if (targetId === 0) {
    console.log("Penghapusan dibatalkan. Kembali ke menu utama.\n");
    return;
  }

  if (targetId === -1) {
    searchItem();
    return;
  }

  // Validasi input ID
  if (!Number.isInteger(targetId) || targetId <= -1) {
    console.log("ID tidak valid! Masukkan angka yang benar.\n");
    return;
  }

  // Cari indeks item berdasarkan ID
  const itemIndex: number = menuItems.findIndex((item) => item.id === targetId);
  if (itemIndex === -1) {
    console.log("Menu dengan ID tersebut tidak ditemukan.\n");
    return;
  }

  const targetItem = menuItems[itemIndex];

  // Konfirmasi sebelum menghapus item
  const confirmDelete: boolean =
    readline.keyInYN(
      `Apakah anda yakin ingin menghapus menu "${targetItem?.name}" (ID: ${targetItem?.id})? `,
    ) === true;

  if (!confirmDelete) {
    console.log("Penghapusan dibatalkan.\n");
    return;
  }

  // Hapus item dari array
  menuItems.splice(itemIndex, 1);
  console.log(`Menu "${targetItem?.name}" berhasil dihapus!\n`);
}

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
    console.log(`Category  : ${item?.category}`);
  }
  console.log("--------------------------------\n");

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
4. Kategori
5. Exit\n`);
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

        const confirmUpdateNama: boolean =
          readline.keyInYN(
            `Apakah anda yakin ingin mengupdate menu "${item?.name}" (ID: ${item?.id})? `,
          ) === true;

        if (!confirmUpdateNama) {
          console.log("Pembaruan dibatalkan.\n");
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

        const confirmUpdateHarga: boolean =
          readline.keyInYN(
            `Apakah anda yakin ingin mengupdate menu "${item?.price}" (ID: ${item?.id})? `,
          ) === true;

        if (!confirmUpdateHarga) {
          console.log("Pembaruan dibatalkan.\n");
          updateAgain = true;
          break;
        }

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

        const confirmUpdateStock: boolean =
          readline.keyInYN(
            `Apakah anda yakin ingin mengupdate menu "${item?.stock}" (ID: ${item?.id})? `,
          ) === true;

        if (!confirmUpdateStock) {
          console.log("Pembaruan dibatalkan.\n");
          updateAgain = true;
          break;
        }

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
        if (menuItems.length !== 0) {
          const categories = menuItems
            .map((item) => item.category)
            .filter(
              (cat, i) =>
                menuItems.findIndex((item) => item.category === cat) === i,
            );

          console.log("\nCategory List / Buat Baru");
          console.log("--------------------------------");
          for (const category of categories) {
            console.log(`• ${category}`);
          }
          console.log("--------------------------------\n");
        }

        const inputCateogry: string = readline.question(
          `• Berikan nilai yang diubah (${item?.stock}): `,
        );
        const confirmCategory: boolean =
          readline.keyInYN(
            `Apakah anda yakin ingin mengupdate menu "${item?.category}" (ID: ${item?.id})? `,
          ) === true;

        if (!confirmCategory) {
          console.log("Pembaruan dibatalkan.\n");
          updateAgain = true;
          break;
        }

        item!.category = inputCateogry;

        break;
      case 5:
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

function searchItem(): void {
  let results;
  const inputSearch = readline.question("• Masukan nama yang ingin dicari: ");
  const inputFilterValidation = readline.keyInYN(
    "• Apakah ingin menggunakan filter? ",
  );

  if (inputFilterValidation) {
    const categories = menuItems
      .map((item) => item.category)
      .filter(
        (cat, i) => menuItems.findIndex((item) => item.category === cat) === i,
      );
    console.log("--------------------------------");
    for (const category of categories) {
      console.log(`• ${category}`);
    }
    console.log("--------------------------------\n");

    const inputFilter = readline.question(
      "• Masukan nama kategori yang ingin difilter: ",
    );

    results = menuItems.filter((item, index) => {
      return (
        item.name.toLowerCase().includes(inputSearch) &&
        item.category === inputFilter
      );
    });
  } else {
    results = menuItems.filter((item, index) => {
      return item.name.toLowerCase().includes(inputSearch);
    });
  }

  console.log("\nResults");

  if (results.length === 0) {
    console.log("Data tidak ditemukan.");
    return;
  }

  for (let i = 0; i < results.length; i++) {
    const item = results[i];
    console.log("--------------------------------");
    console.log(`ID        : ${item?.id}`);
    console.log(`Nama Menu : ${item?.name}`);
    console.log(`Harga     : Rp${item?.price.toLocaleString("id-ID")}`);
    console.log(`Stok      : ${item?.stock}`);
    console.log(`Category  : ${item?.category}`);
  }
  console.log("--------------------------------");
}

// Titik masuk utama aplikasi
function main(): void {
  console.log(rawLogo);

  // Perulangan pemesanan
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
