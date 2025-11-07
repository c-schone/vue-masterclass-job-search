import { mount } from '@vue/test-utils';
import MainNav from '../../../components/MainNav.vue';
import { it } from 'vitest';
import { describe } from 'vitest';
import { expect } from 'vitest';
import { render, screen } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';

describe('MainNav', () => {
	it('displays company name', () => {
		const wrapper = mount(MainNav);
		const companyName = wrapper
			.findAll('*')
			.find((node) => node.text() === `Lots o' careers`);
		expect(companyName.element).toBeInTheDocument;
	});

	it('displays company name with testing-library', () => {
		render(MainNav);
		const companyName = screen.findByText(`Lots o' careers`);
		expect(companyName).toBeInTheDocument;
	});

	it('displays menu items for navigation', () => {
		render(MainNav);
		const navigationMenuItems = screen.getAllByRole('listitem');
		const navigationMenuTexts = navigationMenuItems.map(
			(item) => item.textContent,
		);
		expect(navigationMenuTexts).toEqual([
			'Teams',
			'Locations',
			"Life at Lots o's",
			'How we hire',
			'Students',
			'Jobs',
		]);
	});

	describe('when user logs in', () => {
		it('displays user profile picture', async () => {
			render(MainNav);

			let profileImage = screen.queryByRole('img', {
				name: /user profile image/i,
			});
			expect(profileImage).not.toBeInTheDocument();

			const loginButton = screen.getByRole('button', {
				name: /sign in/i,
			});
			await userEvent.click(loginButton);
			profileImage = screen.getByRole('img', {
				name: /user profile image/i,
			});
			expect(loginButton).not.toBeInTheDocument();
			expect(profileImage).toBeInTheDocument();
		});
	});
});
