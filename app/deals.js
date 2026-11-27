// 36 Black Friday deals, each found and checked by the builder on 27 Nov 2026
// (after the competition opened). Prices were read in-session from the source
// named on each deal's card — a deals roundup that names the store, or the
// store's own page via that roundup. Never list a price no source showed.
//
// Fields: id, title, store, cat, price (sale), was (usual), url (store link),
// checked (ISO UTC), source (where the price was read), group (same product at
// another store), low (price-history evidence for a NEW LOW verdict),
// evidence (the proof behind the verdict, shown on the deal page).

export const deals = [
  // Audio
  { id: 'airpods-pro-3-amazon', title: 'Apple AirPods Pro 3', store: 'Amazon', cat: 'Audio', price: 149, was: 249, url: 'https://www.amazon.com/s?k=Apple+AirPods+Pro+3', checked: '2026-11-27T09:44:00Z', source: 'BF Deals Diary, 27 Nov', group: 'app3', low: true, evidence: 'Best price ever for this model, per the diary.' },
  { id: 'airpods-pro-3-target', title: 'Apple AirPods Pro 3', store: 'Target', cat: 'Audio', price: 149.99, was: 249.99, url: 'https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov', group: 'app3' },
  { id: 'airpods-pro-3-bestbuy', title: 'Apple AirPods Pro 3', store: 'Best Buy', cat: 'Audio', price: 149.99, was: 249.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3', checked: '2026-11-27T09:44:00Z', source: 'BeeBulletin, 27 Nov', group: 'app3' },
  { id: 'airpods-pro-3-walmart', title: 'Apple AirPods Pro 3', store: 'Walmart', cat: 'Audio', price: 149, was: 249, url: 'https://www.walmart.com/search?q=Apple+AirPods+Pro+3', checked: '2026-11-27T09:44:00Z', source: 'BeeBulletin, 27 Nov', group: 'app3' },
  { id: 'sony-wh1000xm5-bestbuy', title: 'Sony WH-1000XM5 noise-cancelling headphones', store: 'Best Buy', cat: 'Audio', price: 169, was: 398, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'beats-studio-pro-walmart', title: 'Beats Studio Pro wireless headphones', store: 'Walmart', cat: 'Audio', price: 99, was: 299, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'beats-solo-4-target', title: 'Beats Solo 4 on-ear headphones', store: 'Target', cat: 'Audio', price: 79.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Beats+Solo+4', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'bose-qc-target', title: 'Bose QuietComfort headphones', store: 'Target', cat: 'Audio', price: 169.99, was: 359.99, url: 'https://www.target.com/s?searchTerm=Bose+QuietComfort+headphones', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  // TVs & Home Theatre
  { id: 'tcl-65-fire-tv-bestbuy', title: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)', store: 'Best Buy', cat: 'TVs', price: 229.99, was: 469.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'hisense-65-roku-walmart', title: 'Hisense 65-inch H5R1 4K Roku TV', store: 'Walmart', cat: 'TVs', price: 228, was: 398, url: 'https://www.walmart.com/search?q=Hisense+65-inch+4K+Roku+TV', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'insignia-40-fire-tv-bestbuy', title: 'Insignia 40-inch F40 Series Full HD Smart Fire TV', store: 'Best Buy', cat: 'TVs', price: 89.99, was: 149.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40-inch+Fire+TV', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  // Computing
  { id: 'macbook-air-m5-amazon', title: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', store: 'Amazon', cat: 'Computing', price: 989, was: 1299, url: 'https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5', checked: '2026-11-27T09:44:00Z', source: 'BF Deals Diary, 27 Nov', group: 'mba-m5' },
  { id: 'macbook-air-m5-bestbuy', title: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', store: 'Best Buy', cat: 'Computing', price: 999, was: 1299, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+13-inch+M5', checked: '2026-11-27T09:44:00Z', source: 'BeeBulletin, 27 Nov', group: 'mba-m5' },
  { id: 'hp-omnibook-5-bestbuy', title: 'HP OmniBook 5 14-inch 2K OLED touchscreen laptop', store: 'Best Buy', cat: 'Computing', price: 449.99, was: 799.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'samsung-9100-pro-amazon', title: 'Samsung 9100 Pro 2TB solid-state drive', store: 'Amazon', cat: 'Computing', price: 349.99, was: 679.97, url: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'airtag-2-amazon', title: 'Apple AirTag 2 (1-pack)', store: 'Amazon', cat: 'Computing', price: 18, was: 29, url: 'https://www.amazon.com/s?k=Apple+AirTag+2', checked: '2026-11-27T09:44:00Z', source: 'BF Deals Diary, 27 Nov', group: 'airtag2' },
  { id: 'airtag-2-bestbuy', title: 'Apple AirTag 2 (1-pack)', store: 'Best Buy', cat: 'Computing', price: 18, was: 29, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirTag+2', checked: '2026-11-27T09:44:00Z', source: 'BeeBulletin, 27 Nov', group: 'airtag2' },
  { id: 'airtag-2-walmart', title: 'Apple AirTag 2 (1-pack)', store: 'Walmart', cat: 'Computing', price: 18, was: 29, url: 'https://www.walmart.com/search?q=Apple+AirTag+2', checked: '2026-11-27T09:44:00Z', source: 'BeeBulletin, 27 Nov', group: 'airtag2' },
  { id: 'kindle-paperwhite-amazon', title: 'Amazon Kindle Paperwhite 16GB (2024 model)', store: 'Amazon', cat: 'Computing', price: 129.99, was: 199.99, url: 'https://www.amazon.com/All-new-Amazon-Kindle-Paperwhite-glare-free/dp/B0CFPTK5JG', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov', group: 'kindle-pw' },
  { id: 'kindle-paperwhite-target', title: 'Amazon Kindle Paperwhite 16GB (2024 model)', store: 'Target', cat: 'Computing', price: 129.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Kindle+Paperwhite+16GB', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov', group: 'kindle-pw' },
  { id: 'lenovo-legion-7i-bh', title: 'Lenovo Legion Pro 7i gaming laptop', store: 'B&H', cat: 'Computing', price: 3999.99, was: 5299.99, url: 'https://www.bhphotovideo.com/c/search?q=Lenovo+Legion+Pro+7i', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'gigabyte-z890-newegg', title: 'Gigabyte Z890 Aorus Master motherboard', store: 'Newegg', cat: 'Computing', price: 289.99, was: 499.99, url: 'https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'apple-watch-s12-amazon', title: 'Apple Watch Series 12 GPS 42mm', store: 'Amazon', cat: 'Computing', price: 299, was: 399, url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12', checked: '2026-11-27T09:44:00Z', source: 'BF Deals Diary, 27 Nov' },
  // Smart Home
  { id: 'ring-doorbell-2k-amazon', title: 'Ring Battery Doorbell 2K (newest model)', store: 'Amazon', cat: 'Smart Home', price: 39.99, was: 99.99, url: 'https://www.amazon.com/Ring-Battery-Doorbell-newest-Built/dp/B0FHJ7TKZM', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'ring-spotlight-cam-amazon', title: 'Ring Spotlight Cam Plus (Battery, White)', store: 'Amazon', cat: 'Smart Home', price: 79.99, was: 149.99, url: 'https://www.amazon.com/Ring-Spotlight-Cam-Plus-Battery-White/dp/B09JZ5BG26', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'echo-show-5-amazon', title: 'Amazon Echo Show 5 (newest model)', store: 'Amazon', cat: 'Smart Home', price: 59.99, was: 99.99, url: 'https://www.amazon.com/All-new-Echo-Show-5/dp/B09B2SBHQK', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'roomba-105-amazon', title: 'iRobot Roomba 105 Vac robot vacuum with AutoEmpty Dock', store: 'Amazon', cat: 'Smart Home', price: 237.48, was: 449.99, url: 'https://www.amazon.com/iRobot-Power-Lifting-Self-Empties-Navigation-Multi-Surface/dp/B0DWG1K24K', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'shark-av2501s-amazon', title: 'Shark AV2501S AI Ultra robot vacuum', store: 'Amazon', cat: 'Smart Home', price: 259.99, was: 549.99, url: 'https://www.amazon.com/Shark-AV2501S-Self-Empty-Navigation-UltraClean/dp/B09H8CWFNK', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  // Kitchen
  { id: 'kitchenaid-artisan-amazon', title: 'KitchenAid Artisan 5-Qt Tilt-Head Stand Mixer KSM150PS', store: 'Amazon', cat: 'Kitchen', price: 349.99, was: 499.99, url: 'https://www.amazon.com/KitchenAid-KSM150PS-Mess-Free-Ingredients-Tilt-Head/dp/B076B1VM3W', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'chefman-air-fryer-amazon', title: 'Chefman TurboFry 9-Qt Air Fryer', store: 'Amazon', cat: 'Kitchen', price: 69.99, was: 119.99, url: 'https://www.amazon.com/Chefman-TurboFry-High-Powered-Crispier-Dehydrate/dp/B0FZF445YL', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'keurig-k-express-amazon', title: 'Keurig K-Express Single Serve Coffee Maker', store: 'Amazon', cat: 'Kitchen', price: 59.99, was: 109.99, url: 'https://www.amazon.com/Keurig-K-Express-Coffee-Single-Brewer/dp/B09715G57M', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'ninja-luxe-cafe-amazon', title: 'Ninja Luxe Café Premier 3-in-1 Espresso Machine', store: 'Amazon', cat: 'Kitchen', price: 499.99, was: 599.99, url: 'https://www.amazon.com/Ninja-Espresso-Integrated-Hands-Free-ES601GM/dp/B0F452YBW1', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  // Toys & Games
  { id: 'lego-rhino-amazon', title: 'LEGO Creator 3-in-1 Wild Animals: Majestic Rhino', store: 'Amazon', cat: 'Toys & Games', price: 26.99, was: 59.99, url: 'https://www.amazon.com/LEGO-Creator-3in1-Wild-Animals/dp/B0DRW69H11', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'nba-2k27-target', title: 'NBA 2K27 (PlayStation 5)', store: 'Target', cat: 'Toys & Games', price: 29.99, was: 67.99, url: 'https://www.target.com/s?searchTerm=NBA+2K27+PlayStation+5', checked: '2026-11-27T09:44:00Z', source: 'Benzinga, 27 Nov' },
  { id: 'lego-botanicals-amazon', title: 'LEGO Botanicals Rocking Plants', store: 'Amazon', cat: 'Toys & Games', price: 18.39, was: 22.99, url: 'https://www.amazon.com/dp/B0G2SZQS1C', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
  { id: 'picassotiles-amazon', title: 'PicassoTiles 100-Piece Magnetic Tiles', store: 'Amazon', cat: 'Toys & Games', price: 27.99, was: 39.99, url: 'https://www.amazon.com/PicassoTiles-Magnetic-Building-No-limit-recognition/dp/B00AU56C5W', checked: '2026-11-27T09:45:00Z', source: 'BuyVia, 27 Nov' },
];

export const CATEGORIES = ['Audio', 'TVs', 'Computing', 'Smart Home', 'Kitchen', 'Toys & Games'];
