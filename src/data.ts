// Edit your details here.
export const SHOP = {
  whatsapp: '919946726365', // TODO: your number with country code, no +
  phone: '+91 9946726365',
  address: 'Mundoth, Ulliyeri, Kozhikode, Kerala',
  launch: 'Soft launch on 11 December 2026',
  instagram: 'https://www.instagram.com/mochamistcafe?dmpr=ajIwaXRmZ3N0ZThr', // TODO
  carWash: {
    status: 'soon' as 'soon' | 'open', // change to 'open' when the car wash starts
    note: 'Car wash service coming soon',
  },
}
export const nav = [
  { to: '/', label: 'Home' }, { to: '/menu', label: 'Menu' }, { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'Our story' }, { to: '/contact', label: 'Visit us' },
]
// Paste this `menu` export into src/data.ts (replace the old one).
// Photo for each item = /public/images/menu/<name-lowercase-with-hyphens>.jpg
export const menu: Record<string, [string, string][]> = {
  'Tea & Coffee': [['Kerala chaya', 'Strong milk tea, brewed the nadan way.'], ['Sulaimani', 'Black tea with lemon, mint and a touch of spice.'], ['Kattan chaya', 'Plain black tea, no milk, no fuss.'], ['Masala chai', 'Cardamom, ginger and warm spice.'], ['Kattan kaappi', 'Strong black coffee, simple and bold.'], ['Coffee', 'Hot milk coffee, brewed fresh.']],
  Snacks: [['Pazham pori', 'Ripe banana fritters, crisp outside and soft inside.'], ['Uzhunnu vada', 'Golden urad dal doughnuts with coconut chutney.'], ['Parippu vada', 'Crunchy dal fritters with curry leaf.'], ['Ulli vada', 'Onion fritters, hot and crackly.'], ['Egg puffs', 'Flaky pastry around a spiced egg masala.'], ['Veg cutlet', 'Crumb fried, served with onion and sauce.']],
  'Malabar Specials': [['Unnakaya', 'Sweet plantain stuffed with coconut and cashew.'], ['Irachi pathiri', 'Rice crepes layered with spiced meat.'], ['Chattipathiri', 'Malabar layered pastry, sweet and rich.'], ['Kozhikode halwa', 'Slow cooked, glossy and chewy.']],
  'Cold & Fresh': [['Sarbath', 'Nannari, lime and basil seeds over ice.'], ['Fresh lime soda', 'Sweet, salted or mixed.'], ['Sharjah shake', 'Banana, milk and a Kerala favourite.'], ['Falooda', 'Rose, vermicelli, jelly and ice cream.'], ['Fresh juice', 'Pressed to order from the day\u2019s fruit.'], ['Tender coconut', 'Straight from the shell.']],
  'Grills & Biriyani': [['Grilled chicken', 'Marinated overnight, charred just right.'], ['Peri peri fries', 'Crisp, salted and dusted with spice.'], ['Chicken roll', 'Soft paratha, grilled chicken, mint chutney.'], ['Malabar chicken biriyani', 'Fragrant dum rice with tender chicken.']],
}