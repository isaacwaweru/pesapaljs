const axios = require("axios");

class PesaPal {
  // PesaPal API Credentials
  #consumerKey = process.env.PESAPAL_CONSUMER_KEY;
  #consumerSecret = process.env.PESAPAL_CONSUMER_SECRET;

  // PesaPal API URLs
  #authURL = process.env.PESAPAL_AUTH_URL;
  #ipnsURL = process.env.PESAPAL_IPNS_URL;
  #orderRequestURL = process.env.PESAPAL_ORDER_REQUEST_URL;
  #getTxnStatusURL = process.env.PESAPAL_TXN_STATUS_URL;

  // Generate access token
  async #generateToken() {
    try {
      const headers = {
        "Content-Type": "application/json",
      };

      const body = {
        consumer_key: this.#consumerKey,
        consumer_secret: this.#consumerSecret,
      };

      const response = await axios.post(this.#authURL, body, { headers });
      return response.data.token;
    } catch (err) {
      throw new Error(`Token generation failed: ${err.message}`);
    }
  }

  // Submit Order Request
  async submitOrderRequest(body) {
    try {
      const token = await this.#generateToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(this.#orderRequestURL, body, {
        headers,
      });
      return response.data;
    } catch (err) {
      throw new Error(`Order Request failed: ${err.message}`);
    }
  }

  //Get Transaction Status
  async getTxnStatus(orderTrackingId) {
    try {
      const token = await this.#generateToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.get(this.#getTxnStatusURL, {
        headers,
        params: {
          orderTrackingId,
        },
      });

      return response.data;
    } catch (err) {
      throw new Error(`Get Transaction Status: ${err.message}`);
    }
  }

  // Register IPN URL
  async registerURL(url, body) {
    try {
      const token = await this.#generateToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(url, body, { headers });
      return response.data;
    } catch (err) {
      throw new Error(`URL registration failed: ${err.message}`);
    }
  }

  // Get Registered IPNs
  async getIPNs() {
    try {
      const token = await this.#generateToken();
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };

      const response = await axios.get(this.#ipnsURL, { headers });
      return response.data;
    } catch (err) {
      throw new Error(`Registered IPNs failed: ${err.message}`);
    }
  }
}

const pesapal = new PesaPal();

// pesapal
//   .getTxnStatus("37e9ba50-5475-4dbb-9f87-d9f5f0c27394")
//   .then((data) => {
//     console.log("Response: ", data);
//   })
//   .catch((err) => {
//     console.log("Error: ", err);
//   });

// pesapal
//   .submitOrderRequest({
//     id: "5e33f7799ccf643fb923b3b3",
//     currency: "KES",
//     amount: 10.0,
//     description: "Payment description goes here",
//     callback_url:
//       "https://safari-tap-backend-608479602395.africa-south1.run.app/webhooks/deposit-pesapal-callback",
//     redirect_mode: "",
//     notification_id: "f4a9e8d0-43ce-454a-8004-d9f57fb6fd57",
//     branch: "Store Name - HQ",
//     billing_address: {
//       email_address: "john.doe@example.com",
//       phone_number: "0723xxxxxx",
//       country_code: "KE",
//       first_name: "John",
//       middle_name: "",
//       last_name: "Doe",
//       line_1: "Pesapal Limited",
//       line_2: "",
//       city: "",
//       state: "",
//       postal_code: "",
//       zip_code: "",
//     },
//   })
//   .then((data) => {
//     console.log("Response: ", data);
//   })
//   .catch((err) => {
//     console.log("Error: ", err);
//   });

// pesapal
//   .getIPNs()
//   .then((data) => {
//     console.log("Response: ", data);
//   })
//   .catch((err) => {
//     console.log("Error: ", err);
//   });

// pesapal
//   .registerURL("https://cybqa.pesapal.com/pesapalv3/api/URLSetup/RegisterIPN", {
//     url: "https://safari-tap-backend-608479602395.africa-south1.run.app/webhooks/deposit-pesapal-callback",
//     ipn_notification_type: "POST",
//   })
//   .then((data) => {
//     console.log("URL Register: ", data);
//   })
//   .catch((err) => {
//     console.log("Error: ", err);
//   });

// pesapal
//   .generateToken()
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
