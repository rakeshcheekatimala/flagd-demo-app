function FeatureDemo({ flags }) {
  return (
    <div className="feature-demo">
      <h2>Live Feature Demonstration</h2>
      <p className="demo-description">
        See how feature flags affect the actual user experience
      </p>

      <div className="demo-section">
        <h3>Checkout Flow</h3>
        {flags['new-checkout-flow'] ? (
          <div className="feature-enabled">
            <div className="checkout-new">
              <h4>✨ New Streamlined Checkout</h4>
              <p>You're seeing the new, improved checkout experience!</p>
              <div className="checkout-steps">
                <div className="step">1. Review Cart</div>
                <div className="step">2. Enter Details</div>
                <div className="step">3. Confirm & Pay</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="feature-disabled">
            <div className="checkout-old">
              <h4>📋 Standard Checkout</h4>
              <p>Using the standard checkout flow.</p>
              <div className="checkout-steps">
                <div className="step">1. Cart</div>
                <div className="step">2. Shipping</div>
                <div className="step">3. Billing</div>
                <div className="step">4. Review</div>
                <div className="step">5. Payment</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="demo-section">
        <h3>Premium Features</h3>
        {flags['premium-features'] ? (
          <div className="feature-enabled">
            <div className="premium-features">
              <h4>⭐ Premium Features Active</h4>
              <ul>
                <li>Advanced Analytics Dashboard</li>
                <li>Priority Customer Support</li>
                <li>Unlimited API Requests</li>
                <li>Custom Branding Options</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="feature-disabled">
            <div className="standard-features">
              <h4>Standard Features</h4>
              <ul>
                <li>Basic Analytics</li>
                <li>Standard Support</li>
                <li>Limited API Requests</li>
              </ul>
              <p className="upgrade-prompt">Upgrade to Premium for more features!</p>
            </div>
          </div>
        )}
      </div>

      <div className="demo-section">
        <h3>UI Design</h3>
        {flags['experimental-ui'] ? (
          <div className="feature-enabled">
            <div className="ui-experimental">
              <h4>🎨 Experimental UI Design</h4>
              <p>You're part of the 30% seeing our new experimental design!</p>
              <div className="ui-preview experimental">
                <div className="ui-element">Modern Card Layout</div>
                <div className="ui-element">Smooth Animations</div>
                <div className="ui-element">Dark Mode Ready</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="feature-disabled">
            <div className="ui-standard">
              <h4>📐 Standard UI Design</h4>
              <p>Using the current stable UI design.</p>
              <div className="ui-preview standard">
                <div className="ui-element">Classic Layout</div>
                <div className="ui-element">Stable Design</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="demo-section">
        <h3>Welcome Banner</h3>
        <div className="banner-demo">
          <div className="welcome-banner">
            {flags['personalized-banner']}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeatureDemo

