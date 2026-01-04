import { createElement } from 'lwc';
import WelcomeBanner from 'c/welcomeBanner';

describe('c-welcome-banner', () => {
    afterEach(() => {
        // The jsdom instance is shared across test cases in a single file so reset the DOM
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('displays default greeting when no userName is provided', () => {
        const element = createElement('c-welcome-banner', {
            is: WelcomeBanner
        });
        document.body.appendChild(element);

        // Return a promise to wait for any asynchronous DOM updates
        return Promise.resolve().then(() => {
            // Verify default greeting
            const greeting = element.shadowRoot.querySelector('.slds-text-heading_large');
            expect(greeting.textContent).toBe('Welcome!');
        });
    });

    it('displays personalized greeting when userName is provided', () => {
        const USER_NAME = 'Dr. Eva Rostova';
        const element = createElement('c-welcome-banner', {
            is: WelcomeBanner
        });
        element.userName = USER_NAME;
        document.body.appendChild(element);

        return Promise.resolve().then(() => {
            const greeting = element.shadowRoot.querySelector('.slds-text-heading_large');
            expect(greeting.textContent).toBe(`Hello, ${USER_NAME}!`);
        });
    });

    it('displays subtitle when provided', () => {
        const SUBTITLE = 'Manage your space tourism operations';
        const element = createElement('c-welcome-banner', {
            is: WelcomeBanner
        });
        element.subtitle = SUBTITLE;
        document.body.appendChild(element);

        return Promise.resolve().then(() => {
            const subtitle = element.shadowRoot.querySelector('.slds-text-body_regular');
            expect(subtitle).toBeTruthy();
            expect(subtitle.textContent).toBe(SUBTITLE);
        });
    });

    it('does not display subtitle when not provided', () => {
        const element = createElement('c-welcome-banner', {
            is: WelcomeBanner
        });
        document.body.appendChild(element);

        return Promise.resolve().then(() => {
            const subtitle = element.shadowRoot.querySelector('.slds-text-body_regular');
            expect(subtitle).toBeNull();
        });
    });
});

