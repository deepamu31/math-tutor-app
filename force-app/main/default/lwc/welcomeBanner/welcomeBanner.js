import { LightningElement, api } from 'lwc';

/**
 * A simple welcome banner component that displays a personalized greeting.
 * 
 * @example
 * <c-welcome-banner 
 *   title="Welcome to Space Cloud"
 *   subtitle="Manage your space tourism operations"
 *   user-name="Dr. Eva Rostova">
 * </c-welcome-banner>
 */
export default class WelcomeBanner extends LightningElement {
    /**
     * The title text displayed in the card header
     * @type {string}
     */
    @api title = 'Welcome';

    /**
     * Optional subtitle text displayed below the greeting
     * @type {string}
     */
    @api subtitle;

    /**
     * Optional user name to personalize the greeting
     * @type {string}
     */
    @api userName;

    /**
     * Whether to show the space icon
     * @type {boolean}
     */
    @api showIcon = false;

    /**
     * Computed property that generates the greeting message
     * @returns {string} Personalized greeting or default message
     */
    get greeting() {
        if (this.userName) {
            return `Hello, ${this.userName}!`;
        }
        return 'Welcome!';
    }
}

