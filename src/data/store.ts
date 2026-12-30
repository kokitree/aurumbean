// Everything about the store that is not a product lives here: name, contact, policies.
// The "Ask about this product" box reads `policies` too, so write them as plainly and specifically
// as you would answer a customer by email: real numbers, real countries, real days.

export const store = {
	name: 'Phnom Penh-based coffee bean supplier',
	// Short name for the header wordmark.
	short: 'Aurum Bean',
	tagline: 'We supply the most sought-after beans from the Central Highlands to your café door in Cambodia.',
	description:
		'We supply the most sought-after beans from the Central Highlands to your café door in Cambodia.',
	email: 'hello@aurumbean.com',
	location: 'Phnom Penh, Cambodia',
	// Shown on the contact page. Leave empty to hide.
	hours: 'We answer email Monday to Friday, usually within one working day.',
	currency: 'USD',
	// How checkout works, in one line. Shown under every Buy button and given to the Ask box.
	// If you do not tick "Let customers adjust quantity" on your Payment Links, remove the sentence about quantity.
	checkout: 'Each checkout is one product on a secure Stripe page. For more than one of the same product, change the quantity on the Stripe page. For two different products, check out once for each, because there is no cart.',
	locale: 'en-US',
	// Categories in the order the shop shows them. `id` must match `category:` in product files.
	categories: [
		{ id: 'coffeebeans', label: 'Coffee Beans' },
		{ id: 'brewinggear', label: 'Brewing Gear' },
		{ id: 'bunledgifts', label: 'Bundles & Gift Sets' },
	],
	nav: [
		{ label: 'Shop', href: '/shop/' },
		{ label: 'About', href: '/about/' },
		{ label: 'Delivery', href: '/delivery/' },
		{ label: 'Contact', href: '/contact/' },
	],
};

// Shipping and returns. Rendered on /shipping/ and given to the Ask box on every product page.
export const policies: { heading: string; text: string }[] = [
	{
		heading: 'When your order ships',
		text: 'In-stock items leave the workshop within 2 working days of your order. ',
	},
	{
		heading: 'Delivery cost and where we delivery',
		text: 'These are delivery estimates, not promises.',
	},
	{
		heading: 'Payment',
		text: 'You can pay through KHQR/ABA',
	},
];
