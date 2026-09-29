export const en = {
  common: {
    welcome: "Welcome to QBOtoExcel",
    siteName: "QBOtoExcel",
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
    profile: "Profile",
    settings: "Settings",
    and: "and",
    loading: "Loading...",
    unexpectedError: "An unexpected error occurred",
    notAvailable: "N/A",
    notFound: "Not Found",
    viewPlans: "View Plans",
    yes: "Yes",
    no: "No",
    theme: {
      light: "Light Theme",
      dark: "Dark Theme",
      toggle: "Toggle Theme"
    }
  },
  notFound: {
    title: "Page not found",
    description: "That page does not exist, or it has moved. Head back home, or convert a QBO or OFX file instead.",
    homeCta: "Back to home",
    convertCta: "Convert a QBO file"
  },
  navigation: {
    home: "Home",
    dashboard: "Dashboard",
    orders: "Orders",
    shipments: "Shipments",
    tracking: "Tracking",
    admin: {
      dashboard: "Dashboard",
      users: "Users",
      subscriptions: "Subscriptions",
      orders: "Orders",
      credits: "Credits",
      application: "Application",
      blog: "Blog",
      pricing: "Pricing",
      commissions: "Commissions",
      withdrawals: "Withdrawals"
    }
  },
  actions: {
    save: "Save",
    cancel: "Cancel",
    confirm: "Confirm",
    delete: "Delete",
    edit: "Edit",
    tryAgain: "Try again",
    createAccount: "Create account",
    sendCode: "Send Code",
    verify: "Verify",
    backToList: "Back to Users",
    saveChanges: "Save Changes",
    createUser: "Create User",
    deleteUser: "Delete User",
    back: "Back",
    resendCode: "Resend Code",
    resendVerificationEmail: "Resend Verification Email",
    upload: "Upload",
    previous: "Previous",
    next: "Next",
    createPost: "New Post",
    deletePost: "Delete Post",
    backToBlog: "Back to Blog"
  },
  email: {
    verification: {
      subject: "Verify your QBOtoExcel account",
      title: "Verify your email address",
      greeting: "Hello {{name}},",
      message: "Thank you for registering with QBOtoExcel. To complete your registration, please click the button below to verify your email address.",
      button: "Verify Email Address",
      alternativeText: "Or, copy and paste the following link into your browser:",
      expiry: "This link will expire in {{expiry_hours}} hours.",
      disclaimer: "If you didn't request this verification, please ignore this email.",
      signature: "The QBOtoExcel Team",
    copyright: "© {{year}} QBOtoExcel. All rights reserved."
    },
    resetPassword: {
      subject: "Reset your QBOtoExcel password",
      title: "Reset your password",
      greeting: "Hello {{name}},",
      message: "We received a request to reset your password. Please click the button below to create a new password. If you didn't make this request, you can safely ignore this email.",
      button: "Reset Password",
      alternativeText: "Or, copy and paste the following link into your browser:",
      expiry: "This link will expire in {{expiry_hours}} hours.",
      disclaimer: "If you didn't request a password reset, no action is required.",
      signature: "The QBOtoExcel Team",
      copyright: "© {{year}} QBOtoExcel. All rights reserved."
    }
  },
  auth: {
    metadata: {
      signin: {
        title: "Sign In",
        description: "Sign in to your QBOtoExcel account to access your dashboard, manage subscriptions, and use premium features.",
      },
      signup: {
        title: "Create Account",
        description: "Create your QBOtoExcel account and start building amazing SaaS applications with our comprehensive starter kit.",
      },
      forgotPassword: {
        title: "Reset Password",
        description: "Reset your QBOtoExcel account password securely. Enter your email to receive password reset instructions.",
      },
      resetPassword: {
        title: "Create New Password",
        description: "Create a new secure password for your QBOtoExcel account. Choose a strong password to protect your account.",
      },
    },
    signin: {
      title: "Sign in to your account",
      welcomeBack: "Welcome back",
      socialLogin: "Sign in with your favorite social account",
      continueWith: "Or continue with",
      email: "Email",
      emailPlaceholder: "Enter your email",
      password: "Password",
      forgotPassword: "Forgot password?",
      rememberMe: "Remember me",
      submit: "Sign in",
      submitting: "Signing in...",
      noAccount: "Don't have an account?",
      signupLink: "Sign up",
      termsNotice: "By clicking continue, you agree to our",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      socialProviders: {
        google: "Google",
        github: "GitHub",
        apple: "Apple"
      },
      errors: {
        invalidEmail: "Please enter a valid email",
        requiredEmail: "Email is required",
        requiredPassword: "Password is required",
        invalidCredentials: "Invalid email or password",
        captchaRequired: "Please complete the captcha verification",
        emailNotVerified: {
          title: "Email verification required",
          description: "Please check your email and click the verification link. If you haven't received the email, click the button below to resend.",
          resendSuccess: "Verification email has been resent, please check your inbox.",
          resendError: "Failed to resend verification email, please try again later.",
          dialogTitle: "Resend Verification Email",
          dialogDescription: "Please complete the captcha verification before resending the verification email",
          emailLabel: "Email Address",
          sendButton: "Send Verification Email",
          sendingButton: "Sending...",
          waitButton: "Wait {seconds}s"
        }
      }
    },
    signup: {
      title: "Sign up for QBOtoExcel",
      createAccount: "Create an account",
      socialSignup: "Sign up with your favorite social account",
      continueWith: "Or continue with",
      name: "Name",
      namePlaceholder: "Enter your name",
      email: "Email",
      emailPlaceholder: "Enter your email",
      password: "Password",
      passwordPlaceholder: "Create a password",
      imageUrl: "Profile Image URL",
      imageUrlPlaceholder: "https://example.com/your-image.jpg",
      optional: "Optional",
      submit: "Create account",
      submitting: "Creating account...",
      haveAccount: "Already have an account?",
      signinLink: "Sign in",
      termsNotice: "By clicking continue, you agree to our",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      verification: {
        title: "Verification Required",
        sent: "We've sent a verification email to",
        checkSpam: "Can't find the email? Please check your spam folder.",
        spamInstruction: "If you still don't see it,"
      },
      errors: {
        invalidName: "Please enter a valid name",
        requiredName: "Name is required",
        invalidEmail: "Please enter a valid email",
        requiredEmail: "Email is required",
        invalidPassword: "Please enter a valid password",
        requiredPassword: "Password is required",
        invalidImage: "Please enter a valid image URL",
        captchaRequired: "Please complete the captcha verification",
        captchaError: "Captcha verification failed, please try again",
        captchaExpired: "Captcha verification expired, please try again"
      }
    },
    forgetPassword: {
      title: "Forgot Password",
      description: "Reset your password and regain access to your account",
      email: "Email",
      emailPlaceholder: "Enter your email",
      submit: "Send reset link",
      submitting: "Sending...",
      termsNotice: "By clicking continue, you agree to our",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      verification: {
        title: "Check your email",
        sent: "We've sent a password reset link to",
        checkSpam: "Can't find the email? Please check your spam folder."
      },
      errors: {
        invalidEmail: "Please enter a valid email",
        requiredEmail: "Email is required",
        captchaRequired: "Please complete the captcha verification"
      }
    },
    resetPassword: {
      title: "Reset Password",
      description: "Create a new password for your account",
      password: "New Password",
      passwordPlaceholder: "Enter your new password",
      confirmPassword: "Confirm Password",
      confirmPasswordPlaceholder: "Confirm your new password",
      submit: "Reset Password",
      submitting: "Resetting...",
      success: {
        title: "Password Reset Successful",
        description: "Your password has been successfully reset.",
        backToSignin: "Back to Sign In",
        goToSignIn: "Back to Sign In"
      },
      errors: {
        invalidPassword: "Password must be at least 8 characters",
        requiredPassword: "Password is required",
        passwordsDontMatch: "Passwords don't match",
        invalidToken: "Invalid or expired reset link. Please try again."
      }
    },
    // Auth error codes mapping for Better Auth 1.4
    authErrors: {
      // User errors
      USER_NOT_FOUND: "No account found with this email",
      USER_ALREADY_EXISTS: "User with this email already exists",
      USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "User already exists. Please use another email",
      USER_EMAIL_NOT_FOUND: "User email not found",
      FAILED_TO_CREATE_USER: "Failed to create user",
      FAILED_TO_UPDATE_USER: "Failed to update user",
      
      // Authentication errors
      INVALID_EMAIL: "Invalid email address",
      INVALID_PASSWORD: "Invalid password",
      INVALID_EMAIL_OR_PASSWORD: "Invalid email or password",
      INVALID_CREDENTIALS: "Invalid credentials provided",
      INVALID_TOKEN: "Invalid or expired token",
      PASSWORD_TOO_SHORT: "Password is too short",
      PASSWORD_TOO_LONG: "Password is too long",
      
      // Email verification errors
      EMAIL_NOT_VERIFIED: "Please verify your email address",
      EMAIL_ALREADY_VERIFIED: "Email is already verified",
      EMAIL_MISMATCH: "Email mismatch",
      EMAIL_CAN_NOT_BE_UPDATED: "Email cannot be updated",
      VERIFICATION_EMAIL_NOT_ENABLED: "Verification email is not enabled",
      
      // Session errors
      SESSION_EXPIRED: "Your session has expired. Please sign in again",
      SESSION_NOT_FRESH: "Session is not fresh. Please re-authenticate",
      FAILED_TO_CREATE_SESSION: "Failed to create session",
      FAILED_TO_GET_SESSION: "Failed to get session",
      
      // Account errors
      ACCOUNT_NOT_FOUND: "Account not found",
      ACCOUNT_BLOCKED: "Your account has been temporarily blocked",
      CREDENTIAL_ACCOUNT_NOT_FOUND: "Credential account not found",
      SOCIAL_ACCOUNT_ALREADY_LINKED: "Social account is already linked",
      LINKED_ACCOUNT_ALREADY_EXISTS: "Linked account already exists",
      FAILED_TO_UNLINK_LAST_ACCOUNT: "Cannot unlink your last account",
      USER_ALREADY_HAS_PASSWORD: "User already has a password",
      
      // Provider errors
      PROVIDER_NOT_FOUND: "Provider not found",
      ID_TOKEN_NOT_SUPPORTED: "ID token not supported",
      FAILED_TO_GET_USER_INFO: "Failed to get user info",
      
      // Security errors
      CAPTCHA_REQUIRED: "Please complete the captcha verification",
      CAPTCHA_INVALID: "Captcha verification failed",
      TOO_MANY_REQUESTS: "Too many requests. Please try again later",
      CROSS_SITE_NAVIGATION_LOGIN_BLOCKED: "Cross-site navigation login blocked",
      INVALID_ORIGIN: "Invalid origin",
      MISSING_OR_NULL_ORIGIN: "Missing or invalid origin",
      
      // Callback URL errors
      INVALID_CALLBACK_URL: "Invalid callback URL",
      INVALID_REDIRECT_URL: "Invalid redirect URL",
      INVALID_ERROR_CALLBACK_URL: "Invalid error callback URL",
      INVALID_NEW_USER_CALLBACK_URL: "Invalid new user callback URL",
      CALLBACK_URL_REQUIRED: "Callback URL is required",
      
      // Validation errors
      VALIDATION_ERROR: "Validation error",
      MISSING_FIELD: "Required field is missing",
      FIELD_NOT_ALLOWED: "Field is not allowed",
      ASYNC_VALIDATION_NOT_SUPPORTED: "Async validation is not supported",
      
      // System errors
      FAILED_TO_CREATE_VERIFICATION: "Failed to create verification",
      EMAIL_SEND_FAILED: "Failed to send email. Please try again later",
      UNKNOWN_ERROR: "An unexpected error occurred"
    }
  },
  admin: {
    metadata: {
      title: "Admin Dashboard",
      description: "Comprehensive admin dashboard for managing users, subscriptions, orders, and system analytics in your SaaS application.",
    },
    dashboard: {
      title: "Admin Dashboard",
      accessDenied: "Access Denied",
      noPermission: "You don't have permission to access the admin dashboard",
      lastUpdated: "Last updated",
      metrics: {
        totalRevenue: "Total Revenue",
        totalRevenueDesc: "All time revenue",
        newCustomers: "Monthly New Customers",
        newCustomersDesc: "New customers this month",
        newOrders: "Monthly New Orders",
        newOrdersDesc: "New orders this month",
        fromLastMonth: "from last month"
      },
      chart: {
        monthlyRevenueTrend: "Monthly Revenue Trend",
        revenue: "Revenue",
        orders: "Orders"
      },
      todayData: {
        title: "Today's Data",
        revenue: "Revenue",
        newUsers: "New Users",
        orders: "Orders"
      },
      monthData: {
        title: "This Month's Data",
        revenue: "Monthly Revenue",
        newUsers: "Monthly New Users",
        orders: "Monthly Orders"
      },
      recentOrders: {
        title: "Recent Orders",
        orderId: "Order ID",
        customer: "Customer",
        plan: "Plan",
        amount: "Amount",
        provider: "Payment Method",
        status: "Status",
        time: "Time",
        total: "Total"
      }
    },
    users: {
      title: "User Management",
      subtitle: "Manage users, roles, and permissions",
      actions: {
        addUser: "Add User",
        editUser: "Edit User",
        deleteUser: "Delete User",
        banUser: "Ban User",
        unbanUser: "Unban User"
      },
      table: {
        columns: {
          id: "ID",
          name: "Name",
          email: "Email",
          role: "Role",
          phoneNumber: "Phone Number",
          emailVerified: "Email Verified",
          banned: "Banned",
          referralCode: "Referral Code",
          referredByCode: "Referred By",
          commissionBalance: "Commission Balance",
          createdAt: "Created At",
          updatedAt: "Updated At",
          actions: "Actions"
        },
        actions: {
          editUser: "Edit User",
          deleteUser: "Delete User",
          clickToCopy: "Click to copy"
        },
        sort: {
          ascending: "Sort ascending",
          descending: "Sort descending",
          none: "Remove sorting"
        },
        noResults: "No users found",
        search: {
          searchBy: "Search by",
          searchPlaceholder: "Search {field}...",
          filterByRole: "Filter by role",
          allRoles: "All Roles",
          banStatus: "Ban status",
          allUsers: "All users",
          bannedUsers: "Banned",
          notBannedUsers: "Not banned",
          view: "View",
          toggleColumns: "Toggle columns"
        },
        pagination: {
          showing: "Showing {start} to {end} of {total} results",
          pageInfo: "Page {current} of {total}"
        },
        dialog: {
          banTitle: "Ban User",
          banDescription: "Are you sure you want to ban this user? They will not be able to access the application.",
          banSuccess: "User banned successfully",
          unbanSuccess: "User unbanned successfully",
          updateRoleSuccess: "User role updated successfully",
          updateRoleFailed: "Failed to update user role"
        }
      },
      banDialog: {
        title: "Ban User",
        description: "Are you sure you want to ban {userName}? They will not be able to access the application."
      },
      unbanDialog: {
        title: "Unban User",
        description: "Are you sure you want to unban {userName}? They will regain access to the application."
      },
      form: {
        title: "User Information",
        description: "Enter user details below",
        labels: {
          name: "Name",
          email: "Email",
          password: "Password",
          confirmPassword: "Confirm Password",
          role: "Role",
          image: "Profile Image",
          phoneNumber: "Phone Number",
          emailVerified: "Email Verified",
          phoneVerified: "Phone Verified",
          banned: "Banned",
          banReason: "Ban Reason",
          referralCode: "Referral Code",
          referredByCode: "Referred By",
          commissionBalance: "Commission Balance"
        },
        placeholders: {
          name: "Enter user's name",
          email: "Enter user's email",
          password: "Enter password (min 8 characters)",
          confirmPassword: "Confirm password",
          selectRole: "Select role",
          image: "https://example.com/avatar.jpg",
          phoneNumber: "Enter phone number",
          banReason: "Reason for banning (optional)"
        },
        validation: {
          nameRequired: "Name is required",
          emailRequired: "Email is required",
          emailInvalid: "Please enter a valid email",
          passwordRequired: "Password is required",
          passwordMinLength: "Password must be at least 8 characters",
          passwordMismatch: "Passwords do not match",
          roleRequired: "Role is required"
        }
      },
      deleteDialog: {
        title: "Delete User",
        description: "Are you absolutely sure? This action cannot be undone. This will permanently delete the user account and remove all associated data."
      },
      messages: {
        createSuccess: "User created successfully",
        updateSuccess: "User updated successfully",
        deleteSuccess: "User deleted successfully",
        deleteError: "Failed to delete user",
        fetchError: "Failed to fetch user data",
        operationFailed: "Operation failed"
      }
    },
    orders: {
      title: "Orders",
      actions: {
        createOrder: "Create Order"
      },
      messages: {
        fetchError: "Failed to load orders. Please try again."
      },
      table: {
        noResults: "No orders found.",
        search: {
          searchBy: "Search by...",
          searchPlaceholder: "Search by {field}...",
          filterByStatus: "Filter by status",
          allStatus: "All Status",
          filterByProvider: "Payment provider",
          allProviders: "All Providers",
          stripe: "Stripe",
          creem: "Creem",
          dodo: "Dodo Payments",
          waffo: "Waffo"
        },
        columns: {
          id: "Order ID",
          user: "User",
          amount: "Amount",
          plan: "Plan",
          status: "Status",
          provider: "Provider",
          providerOrderId: "Provider Order ID",
          createdAt: "Created At",
          updatedAt: "Updated At",
          actions: "Actions"
        },
        actions: {
          openMenu: "Open menu",
          actions: "Actions",
          viewOrder: "View order",
          refundOrder: "Refund order",
          clickToCopy: "Click to copy"
        },
        sort: {
          ascending: "Sort ascending",
          descending: "Sort descending",
          none: "Remove sorting"
        }
      },
      status: {
        pending: "Pending",
        paid: "Paid",
        failed: "Failed",
        refunded: "Refunded",
        canceled: "Canceled"
      }
    },
    blog: {
      title: "Blog Management",
      subtitle: "Create and manage blog posts",
      createPost: "Create Post",
      editPost: "Edit Post",
      actions: {
        newPost: "New Post"
      },
      messages: {
        fetchError: "Failed to load blog posts. Please try again.",
        createSuccess: "Post created successfully",
        updateSuccess: "Post updated successfully",
        deleteSuccess: "Post deleted successfully",
        deleteError: "Failed to delete post",
        operationFailed: "Operation failed",
        uploadSuccess: "Upload successful",
        uploadError: "Upload failed"
      },
      table: {
        noResults: "No posts found.",
        search: {
          searchPlaceholder: "Search by title...",
          filterByStatus: "Filter by status",
          allStatus: "All Status",
          draft: "Draft",
          published: "Published"
        },
        columns: {
          title: "Title",
          status: "Status",
          author: "Author",
          publishedAt: "Published At",
          createdAt: "Created At",
          actions: "Actions"
        },
        actions: {
          edit: "Edit",
          delete: "Delete"
        },
        sort: {
          ascending: "Sort ascending",
          descending: "Sort descending",
          none: "Remove sorting"
        }
      },
      form: {
        title: "Post Information",
        description: "Enter post details below",
        labels: {
          title: "Title",
          slug: "Slug",
          excerpt: "Excerpt",
          coverImage: "Cover Image",
          status: "Status",
          content: "Content"
        },
        placeholders: {
          title: "Enter post title",
          slug: "URL-friendly slug (auto-generated from title)",
          excerpt: "Brief summary of the post",
          coverImage: "Drag and drop or click to upload (max 2MB)",
          content: "Write your content in Markdown..."
        }
      },
      deleteDialog: {
        title: "Delete Post",
        description: "Are you absolutely sure? This action cannot be undone. This will permanently delete the post."
      }
    },
    credits: {
      title: "Credit Transactions",
      subtitle: "View all credit transactions across all users",
      messages: {
        fetchError: "Failed to load credit transactions. Please try again."
      },
      table: {
        noResults: "No credit transactions found.",
        search: {
          searchBy: "Search by...",
          searchPlaceholder: "Search by {field}...",
          filterByType: "Filter by type",
          allTypes: "All Types",
          purchase: "Purchase",
          consumption: "Consumption",
          refund: "Refund",
          bonus: "Bonus",
          adjustment: "Adjustment"
        },
        columns: {
          id: "Transaction ID",
          user: "User",
          type: "Type",
          amount: "Amount",
          balance: "Balance",
          description: "Description",
          createdAt: "Created At",
          metadata: "Metadata"
        },
        actions: {
          clickToCopy: "Click to copy",
          viewDetails: "View details"
        },
        sort: {
          ascending: "Sort ascending",
          descending: "Sort descending",
          none: "Remove sorting"
        },
        pagination: {
          showing: "Showing {start} to {end} of {total} results",
          pageInfo: "Page {current} of {total}"
        }
      },
      type: {
        purchase: "Purchase",
        consumption: "Consumption",
        refund: "Refund",
        bonus: "Bonus",
        adjustment: "Adjustment"
      }
    },
    subscriptions: {
      title: "Subscriptions",
      description: "Manage user subscriptions and billing",
      actions: {
        createSubscription: "Create Subscription"
      },
      messages: {
        fetchError: "Failed to load subscriptions. Please try again."
      },
      table: {
        showing: "Showing {from} to {to} of {total} results",
        noResults: "No subscriptions found.",
        rowsPerPage: "Rows per page",
        page: "Page",
        of: "of",
        view: "View",
        toggleColumns: "Toggle columns",
        goToFirstPage: "Go to first page",
        goToPreviousPage: "Go to previous page", 
        goToNextPage: "Go to next page",
        goToLastPage: "Go to last page",
        search: {
          searchLabel: "Search subscriptions",
          searchField: "Search field",
          statusLabel: "Status",
          providerLabel: "Provider",
          search: "Search",
          clear: "Clear",
          allStatuses: "All statuses",
          allProviders: "All providers",
          stripe: "Stripe",
          creem: "Creem",
          dodo: "Dodo Payments",
          waffo: "Waffo",
          userEmail: "User Email",
          subscriptionId: "Subscription ID",
          userId: "User ID",
          planId: "Plan ID",
          stripeSubscriptionId: "Stripe Subscription ID",
          creemSubscriptionId: "Creem Subscription ID",
          dodoSubscriptionId: "Dodo Subscription ID",
          waffoOrderId: "Waffo Order ID",
          placeholders: {
            userEmail: "Enter user email...",
            subscriptionId: "Enter subscription ID...",
            userId: "Enter user ID...",
            planId: "Enter plan ID...",
            stripeSubscriptionId: "Enter Stripe subscription ID...",
            creemSubscriptionId: "Enter Creem subscription ID...",
            dodoSubscriptionId: "Enter Dodo subscription ID...",
            waffoOrderId: "Enter Waffo order ID...",
            default: "Enter search term..."
          },
          searchBy: "Search by...",
          searchPlaceholder: "Search by {field}...",
          filterByStatus: "Filter by status",
          filterByProvider: "Filter by provider",
          allStatus: "All Status",
          filterByPaymentType: "Payment type",
          allPaymentTypes: "All Types",
          active: "Active",
          canceled: "Canceled",
          expired: "Expired",
          trialing: "Trialing",
          inactive: "Inactive",
          oneTime: "One Time",
          recurring: "Recurring"
        },
        columns: {
          id: "Subscription ID",
          user: "Customer",
          plan: "Plan",
          status: "Status",
          paymentType: "Payment Type",
          provider: "Provider",
          periodStart: "Period Start",
          periodEnd: "Period End",
          cancelAtPeriodEnd: "Will Cancel",
          createdAt: "Created",
          updatedAt: "Updated",
          metadata: "Metadata",
          period: "Period",
          actions: "Actions"
        },
        actions: {
          openMenu: "Open menu",
          actions: "Actions",
          viewSubscription: "View subscription",
          cancelSubscription: "Cancel subscription",
          clickToCopy: "Click to copy"
        },
        sort: {
          ascending: "Sort ascending",
          descending: "Sort descending",
          none: "Remove sorting"
        }
      },
      status: {
        active: "Active",
        trialing: "Trialing",
        canceled: "Canceled",
        cancelled: "Canceled",
        expired: "Expired",
        inactive: "Inactive"
      },
      paymentType: {
        one_time: "One-time",
        recurring: "Recurring"
      }
    },
    pricing: {
      title: "Pricing Plans",
      description: "Manage dynamic pricing plans",
      createPlan: "Create Plan",
      editPlan: "Edit Plan",
      updatePlan: "Update Plan",
      importStatic: "Import Static",
      importing: "Importing...",
      importSuccess: "Plans imported successfully",
      importConfirm: "Import all static plans from config into the database?",
      deletePlan: "Delete Plan",
      confirmDelete: "Are you sure you want to delete this plan?",
      noPlans: "No pricing plans found. Create one or import from static config.",
      localeCoverageWarning: "Some locales have no active plans visible:",
      tabs: {
        subscription: "Subscription Plans",
        credits: "Credit Packs",
      },
      table: {
        name: "Name",
        provider: "Provider",
        price: "Price",
        type: "Type",
        locales: "Locales",
        status: "Status",
        actions: "Actions",
        allLocales: "All",
      },
      fields: {
        provider: "Provider",
        amount: "Amount",
        originalPrice: "Original Price",
        currency: "Currency",
        durationType: "Duration Type",
        durationMonths: "Duration (Months)",
        credits: "Credits",
        recommended: "Recommended",
        active: "Active",
        locales: "Locales",
        stripePriceId: "Stripe Price ID",
        paypalPlanId: "PayPal Plan ID",
        creemProductId: "Creem Product ID",
        dodoProductId: "Dodo Product ID",
        waffoProductId: "Waffo Product ID",
      },
      backToList: "Back to Plans",
      savePlan: "Save Plan",
      saving: "Saving...",
      sections: {
        planInfo: "Plan Information",
        planInfoDesc: "Define the plan name, description and features in each language",
        pricing: "Pricing",
        pricingDesc: "Set the payment provider, amount and pricing model",
        providerConfig: "Provider Configuration",
        providerConfigDesc: "Enter the product or price ID from your payment provider dashboard",
        noProviderConfig: "No additional provider ID required for this provider.",
        displaySettings: "Display Settings",
        displaySettingsDesc: "Control how and where this plan appears on the pricing page",
      },
      form: {
        providerIds: "Provider IDs",
        english: "English",
        name: "Plan Name",
        description: "Description",
        durationLabel: "Duration Label",
        features: "Features (Markdown)",
        localesHint: "Comma-separated locale codes. Leave empty to show to all users.",
        originalPricePlaceholder: "Strikethrough price (optional)",
        durationEnPlaceholder: "month / lifetime / one-time",
        localesPlaceholder: "e.g. en (empty = all)",
      },
      mode: {
        static: "Static",
        dynamic: "Dynamic",
        switchWarning: "Switching pricing mode requires setting the PRICING_MODE environment variable and restarting the application.",
      },
    },
    commissions: {
      title: "Commission Records",
      description: "View all referral commission records",
      search: "Search by email...",
      noData: "No commission records found.",
      total: "total records",
      table: {
        referrer: "Referrer",
        buyer: "Buyer",
        orderAmount: "Order Amount",
        rate: "Rate",
        commission: "Commission",
        status: "Status",
        date: "Date",
        columns: {
          id: "ID",
          referrer: "Referrer",
          referrerEmail: "Referrer Email",
          referrerName: "Referrer Name",
          orderId: "Order ID",
          orderAmount: "Order Amount",
          rate: "Rate",
          commission: "Commission",
          status: "Status",
          date: "Date"
        },
        search: {
          searchBy: "Search by",
          searchPlaceholder: "Search {field}...",
          filterByStatus: "Filter by status"
        }
      },
      noResults: "No commission records found.",
      filter: {
        allStatus: "All Status",
        credited: "Credited",
        pending: "Pending",
        withdrawn: "Withdrawn",
        cancelled: "Cancelled",
        filterByStatus: "Filter by status"
      }
    },
    withdrawals: {
      title: "Withdrawal Requests",
      description: "Manage user withdrawal requests",
      search: "Search by email...",
      noData: "No withdrawal requests found.",
      total: "total requests",
      table: {
        user: "User",
        amount: "Amount",
        method: "Method",
        account: "Account",
        status: "Status",
        adminNote: "Admin Note",
        processedAt: "Processed At",
        processedBy: "Processed By",
        date: "Date",
        actions: "Actions",
        columns: {
          id: "ID",
          user: "User",
          userEmail: "User Email",
          userName: "User Name",
          amount: "Amount",
          method: "Method",
          paymentAccount: "Payment Account",
          status: "Status",
          adminNote: "Admin Note",
          processedAt: "Processed At",
          date: "Date",
          actions: "Actions"
        },
        search: {
          searchBy: "Search by",
          searchPlaceholder: "Search {field}...",
          filterByStatus: "Filter by status"
        }
      },
      noResults: "No withdrawal requests found.",
      actions: {
        approve: "Approve",
        reject: "Reject",
        markProcessing: "Mark Processing"
      },
      dialog: {
        title: "Process Withdrawal",
        note: "Admin Note",
        notePlaceholder: "Enter a note (optional)",
        confirm: "Confirm"
      },
      filter: {
        allStatus: "All Status",
        pending: "Pending",
        processing: "Processing",
        completed: "Completed",
        rejected: "Rejected",
        filterByStatus: "Filter by status"
      }
    },
  },
  pricing: {
    metadata: {
      title: "QBO to Excel – Free & Pro Pricing",
      description: "QBO to Excel is free — convert a single QBO or OFX file to XLSX or CSV in your browser with no account and nothing uploaded. Pro adds batch conversion later.",
    },
    hero: {
      title: "Free & Pro Pricing",
      subtitle: "Convert a single QBO or OFX file to XLSX or CSV right in your browser. No account, no upload, no per-file cost."
    },
    free: {
      name: "Free",
      tagline: "Available now",
      price: "$0",
      features: [
        "Convert a single .qbo or .ofx file to XLSX or CSV",
        "Runs entirely in your browser — nothing uploaded",
        "No account or sign-up required",
        "Unlimited single-file conversions"
      ],
      cta: "Convert a QBO file now"
    },
    pro: {
      name: "Pro",
      badge: "Coming soon",
      price: "$10/mo (planned)",
      features: [
        "Batch conversion — multiple files at once",
        "Early access to new features",
        "Priority support"
      ],
      cta: "Join the Pro waitlist"
    },
    faq: {
      title: "Pricing questions",
      items: [
        { question: "Is QBO to Excel free?", answer: "Yes. Converting a single QBO or OFX file to XLSX or CSV is free in your browser, with no account and no file limit." },
        { question: "What does Pro add?", answer: "Pro will add batch conversion for multiple files, early access to new features and priority support once it launches." },
        { question: "Why does it run locally?", answer: "QBO files are processed in your browser, so your transaction data never leaves your device." },
        { question: "When is Pro available?", answer: "Pro is still in progress. You can keep using the free converter today, and we'll announce Pro when it's ready." }
      ]
    },
    title: "Pricing",
    subtitle: "Convert QBO transactions in the browser, free for everyday use",
    description: "QBOtoExcel converts a single QBO file right in your browser at no charge. A paid plan is planned for batch workflows and higher-volume conversion needs — coming soon.",
    cta: "Get started",
    comingSoon: "Paid plans are coming soon. The free converter is fully available today.",
    allProviders: "All",
    noPlans: "No plans of this type for the selected provider.",
    providers: {
      stripe: "Stripe",
      paypal: "PayPal",
      creem: "Creem",
      dodo: "Dodo",
      waffo: "Waffo"
    },
    recommendedBadge: "Recommended",
    lifetimeBadge: "One-time purchase, lifetime access",
    creditsBadge: "Credits",
    creditsUnit: "credits",
    tabs: {
      subscription: "Subscription",
      credits: "Credits",
      affiliate: "Affiliate",
      withdrawal: "Withdrawal"
    },
    features: {
      securePayment: {
        title: "Multi-Provider Security",
        description: "Support WeChat Pay, Stripe, Creem with enterprise-grade security"
      },
      flexibleSubscription: {
        title: "Flexible Payment Models",
        description: "Time-based subscription or AI-era credit system — choose your style"
      },
      globalCoverage: {
        title: "Global Payment Coverage", 
        description: "Multi-currency and regional payment methods for worldwide access"
      }
    },
    plans: {
      monthly: {
        name: "Monthly Plan",
        description: "Perfect for short-term projects",
        duration: "month",
        features: {
          "所有高级功能": "All premium features",
          "优先支持": "Priority support"
        }
      },
      yearly: {
        name: "Annual Plan",
        description: "Best value for long-term use",
        duration: "year",
        features: {
          "所有高级功能": "All premium features",
          "优先支持": "Priority support",
          "两个月免费": "2 months free"
        }
      },
      lifetime: {
        name: "Lifetime",
        description: "One-time payment, lifetime access",
        duration: "lifetime",
        features: {
          "所有高级功能": "All premium features",
          "优先支持": "Priority support",
          "终身免费更新": "Free lifetime updates"
        }
      }
    }
  },
  payment: {
    metadata: {
      success: {
        title: "Payment Successful",
        description: "Your payment has been processed successfully. Thank you for your subscription and welcome to our premium features.",
      },
      cancel: {
        title: "Payment Cancelled",
        description: "Your payment was cancelled. You can retry the payment or contact our support team for assistance.",
      }
    },
    result: {
      success: {
        title: "Payment Successful",
        description: "Your payment has been processed successfully.",
        actions: {
          viewSubscription: "View Subscription",
          backToHome: "Back to Home"
        }
      },
      cancel: {
        title: "Payment Cancelled",
        description: "Your payment has been cancelled.",
        actions: {
          tryAgain: "Try Again",
          contactSupport: "Contact Support",
          backToHome: "Back to Home"
        }
      },
      failed: "Payment failed, please try again"
    },
    steps: {
      initiate: "Initialize",
      initiateDesc: "Prepare payment",
      pay: "Pay",
      payDesc: "Confirm payment"
    }
  },
  subscription: {
    metadata: {
      title: "My Subscription",
      description: "Manage your subscription plan, view billing history, and update payment methods in your subscription dashboard.",
    },
    title: "My Subscription",
    overview: {
      title: "Subscription Overview",
      planType: "Plan Type",
      status: "Status",
      active: "Active",
      startDate: "Start Date",
      endDate: "End Date",
      progress: "Subscription Progress"
    },
    management: {
      title: "Subscription Management",
      description: "Manage your subscription, view billing history, and update payment methods through the customer portal.",
      manageSubscription: "Manage Subscription",
      changePlan: "Change Plan",
      redirecting: "Redirecting..."
    },
    noSubscription: {
      title: "No Active Subscription Found",
      description: "You currently don't have an active subscription plan.",
      viewPlans: "View Plans"
    }
  },
  dashboard: {
    metadata: {
      title: "Dashboard",
      description: "Manage your account, subscriptions, and profile settings in your personalized dashboard.",
    },
    title: "Dashboard",
    description: "Manage your account and subscriptions",
    profile: {
      title: "Profile Information",
      noNameSet: "No name set",
      role: "Role:",
      emailVerified: "Email verified",
      editProfile: "Edit Profile",
      updateProfile: "Update Profile",
      cancel: "Cancel",
      form: {
        labels: {
          name: "Full Name",
          email: "Email Address",
          image: "Profile Image URL"
        },
        placeholders: {
          name: "Enter your full name",
          email: "Email address",
          image: "https://example.com/your-image.jpg"
        },
        emailReadonly: "Email address cannot be modified",
        imageDescription: "Optional: Enter a URL for your profile picture"
      },
      updateSuccess: "Profile updated successfully",
      updateError: "Failed to update profile. Please try again."
    },
    subscription: {
      title: "Subscription Status",
      status: {
        lifetime: "Lifetime",
        active: "Active",
        canceled: "Canceled",
        cancelAtPeriodEnd: "Canceling at Period End",
        pastDue: "Past Due",
        unknown: "Unknown",
        noSubscription: "No Subscription"
      },
      paymentType: {
        recurring: "Recurring",
        oneTime: "One-time"
      },
      lifetimeAccess: "You have lifetime access",
      expires: "Expires:",
      cancelingNote: "Your subscription will not renew and will end on:",
      noActiveSubscription: "You currently have no active subscription",
      manageSubscription: "Manage Subscription",
      viewPlans: "View Plans"
    },
    credits: {
      title: "Credit Balance",
      available: "Available Credits",
      totalPurchased: "Total Purchased",
      totalConsumed: "Total Used",
      recentTransactions: "Recent Transactions",
      buyMore: "Buy More Credits",
      types: {
        purchase: "Purchase",
        bonus: "Bonus",
        consumption: "Used",
        refund: "Refund",
        adjustment: "Adjustment"
      },
      descriptions: {
        ai_chat: "AI Chat",
        ai_image_generation: "AI Image Generation",
        ai_video_generation: "AI Video Generation",
        image_generation: "Image Generation",
        document_processing: "Document Processing",
        purchase: "Credit Purchase",
        bonus: "Bonus Credits",
        refund: "Credit Refund",
        adjustment: "Admin Adjustment",
        referral_signup_bonus: "Referral Signup Bonus",
        referral_referrer_bonus: "Referral Reward"
      },
      table: {
        type: "Type",
        description: "Description",
        amount: "Amount",
        time: "Time"
      }
    },
    affiliate: {
      title: "Affiliate Program",
      description: "Earn commissions by referring new users",
      referralLink: "Your Referral Link",
      copyLink: "Copy Link",
      copied: "Copied!",
      bonusFailed: "Referral applied, but the signup bonus could not be granted.",
      claimFailed: "Failed to claim referral code.",
      commissionBalance: "Commission Balance",
      commissionRate: "Commission Rate",
      totalCommission: "Total Earned",
      totalReferrals: "Total Referrals",
      paidReferrals: "Paid Referrals",
      signupBonus: "Signup Bonus",
      referrerBonus: "You get {amount} credits per referral signup",
      refereeBonus: "Referred users get {amount} credits",
      noReferrals: "No referrals yet",
      noCommissions: "No commissions yet",
      referralsTab: "Referrals",
      commissionsTab: "Commissions",
      table: {
        user: "User",
        email: "Email",
        joinDate: "Joined",
        buyer: "Buyer",
        orderAmount: "Order Amount",
        rate: "Rate",
        commission: "Commission",
        status: "Status",
        date: "Date"
      },
      status: {
        pending: "Pending",
        credited: "Credited",
        withdrawn: "Withdrawn",
        cancelled: "Cancelled"
      }
    },
    withdrawal: {
      title: "Withdrawal",
      description: "Withdraw your commission balance",
      balance: "Available Balance",
      amount: "Amount",
      amountPlaceholder: "Enter withdrawal amount",
      paymentMethod: "Payment Method",
      selectMethod: "Select payment method",
      paymentAccount: "Payment Account",
      accountPlaceholder: "Enter your payment account",
      submit: "Request Withdrawal",
      minAmount: "Minimum withdrawal amount: {amount}",
      history: "Withdrawal History",
      noHistory: "No withdrawal history",
      methods: {
        alipay: "Alipay",
        paypal: "PayPal",
        bank_transfer: "Bank Transfer"
      },
      status: {
        pending: "Pending",
        processing: "Processing",
        completed: "Completed",
        rejected: "Rejected"
      },
      table: {
        amount: "Amount",
        method: "Method",
        account: "Account",
        status: "Status",
        date: "Date",
        note: "Note"
      }
    },
    account: {
      title: "Account Details",
      memberSince: "Member since",
      phoneNumber: "Phone Number"
    },
    orders: {
      title: "Order History",
      status: {
        pending: "Pending",
        paid: "Paid",
        failed: "Failed",
        refunded: "Refunded",
        canceled: "Canceled"
      },
      provider: {
        stripe: "Stripe",
        creem: "Creem",
        dodo: "Dodo Payments",
        waffo: "Waffo"
      },
      noOrders: "No orders found",
      noOrdersDescription: "You haven't placed any orders yet",
      viewAllOrders: "View All Orders",
      orderDetails: {
        orderId: "Order ID",
        amount: "Amount",
        plan: "Plan",
        status: "Status",
        provider: "Payment Method",
        createdAt: "Created"
      },
      recent: {
        title: "Recent Orders",
        showingRecent: "Showing {count} most recent orders"
      },
      page: {
        title: "All Orders",
        description: "View and manage all your orders",
        backToDashboard: "Back to Dashboard",
        totalOrders: "Total {count} orders"
      }
    },
    linkedAccounts: {
      title: "Linked Accounts",
      connected: "Connected",
      connectedAt: "Connected:",
      noLinkedAccounts: "No linked accounts",
      providers: {
        credential: "Email & Password",
        google: "Google",
        github: "GitHub",
        facebook: "Facebook",
        apple: "Apple",
        discord: "Discord",
        "phone-number": "Phone Number"
      }
    },
    tabs: {
      profile: {
        title: "Profile",
        description: "Manage your personal information and avatar"
      },
      account: {
        title: "Account Management",
        description: "Password changes, linked accounts and security"
      },
      security: {
        title: "Security",
        description: "Password and security settings"
      },
      subscription: {
        description: "Manage your subscription plan and features"
      },
      credits: {
        title: "Credits",
        description: "View your credit balance and transactions"
      },
      orders: {
        description: "View your order history and transactions"
      },
      content: {
        profile: {
          title: "Profile",
          subtitle: "This is how others will see you on the site.",
          username: {
            label: "Username",
            value: "shadcn",
            description: "This is your public display name. It can be your real name or a pseudonym. You can only change this once every 30 days."
          },
          email: {
            label: "Email",
            placeholder: "Select a verified email to display",
            description: "You can manage verified email addresses in your email settings."
          }
        },
        account: {
          title: "Account Settings",
          subtitle: "Manage your account settings and preferences.",
          placeholder: "Account settings content..."
        },
        security: {
          title: "Security Settings",
          subtitle: "Manage your password and security settings.",
          placeholder: "Security settings content..."
        }
      }
    },
    quickActions: {
      title: "Quick Actions",
      editProfile: "Edit Profile",
      accountSettings: "Account Settings",
      subscriptionDetails: "Subscription Details",
      getSupport: "Get Support",
      viewDocumentation: "View Documentation"
    },
    accountManagement: {
      title: "Account Management",
      changePassword: {
        title: "Change Password",
        description: "Update your account password",
        oauthDescription: "Password management is not available for social login accounts",
        button: "Change Password",
        dialogDescription: "Please enter your current password and choose a new one",
        form: {
          currentPassword: "Current Password",
          currentPasswordPlaceholder: "Enter your current password",
          newPassword: "New Password",
          newPasswordPlaceholder: "Enter new password (minimum 8 characters)",
          confirmPassword: "Confirm New Password",
          confirmPasswordPlaceholder: "Confirm your new password",
          cancel: "Cancel",
          submit: "Update Password"
        },
        success: "Password updated successfully",
        errors: {
          required: "Please fill in all required fields",
          mismatch: "New passwords do not match",
          minLength: "Password must be at least 8 characters long",
          failed: "Failed to update password. Please try again."
        }
      },
      deleteAccount: {
        title: "Delete Account",
        description: "Permanently delete your account and all associated data",
        button: "Delete Account",
        confirmTitle: "Delete Account",
        confirmDescription: "Are you absolutely sure you want to delete your account?",
        warning: "⚠️ This action cannot be undone",
        consequences: {
          data: "All your personal data will be permanently deleted",
          subscriptions: "Active subscriptions will be cancelled",
          access: "You will lose access to all premium features"
        },
        form: {
          cancel: "Cancel",
          confirm: "Yes, Delete My Account"
        },
        success: "Account deleted successfully",
        errors: {
          failed: "Failed to delete account. Please try again."
        }
      }
    },
    roles: {
      admin: "Administrator",
      user: "User"
    }
  },
  home: {
    metadata: {
      title: "QBO to Excel Converter – Free & Local",
      description: "Convert QuickBooks QBO to Excel free in your browser. This converter turns bank transactions into XLSX or CSV — processed locally, nothing uploaded.",
    },
    converter: {
      uploadTitle: "Upload your QBO file",
      uploadDescription: "Drop a QBO file here or choose one from your device.",
      dropzone: "Drag and drop your .qbo file here, or click to browse",
      fileHint: "Your file is processed locally and never uploaded.",
      convert: "Convert QBO file",
      converting: "Converting...",
      downloadExcel: "Download Excel",
      downloadCsv: "Download CSV",
      removeFile: "Remove file",
      privacy: "Your financial data stays in your browser.",
      success: "Converted {count} transactions successfully.",
      investmentNotice: "This is an investment statement, so only its cash transactions are included.",
      errors: {
        invalidFile: "Please choose a valid QBO file.",
        noTransactions: "No transactions were found in this QBO file.",
        noTransactionsInvestment: "No transactions were found. This looks like an investment statement — only its cash transactions can be converted, and this file has none."
      }
    },
    hero: {
      title: "QBO to Excel Converter",
      subtitle: "Convert QuickBooks QBO files to Excel (XLSX) or CSV right in your browser."
    },
    howTo: {
      title: "How to Convert QBO to Excel",
      intro: "Here's how to convert a QBO file to Excel, no QuickBooks required.",
      steps: [
        "Upload your .qbo file",
        "It converts locally in your browser",
        "Download the XLSX or CSV you need"
      ],
      closing: "That's it—your QuickBooks transactions are now in a spreadsheet you can sort, filter, or send to your accountant. The conversion runs locally in your browser, and you can download the result when it is ready—no QuickBooks installation required. So if you need this for a bank reconciliation, this is all you need."
    },
    whatIsQbo: {
      title: "What Is a QBO File?",
      body: "A QBO file is a bank transaction file used by QuickBooks to import or exchange account activity. It is a transaction stream, not a full ledger backup, so it holds the individual deposits and withdrawals that hit a bank account rather than your whole company's books. If you have exported bank activity from QuickBooks, you have seen a .qbo file. The catch is that QuickBooks does not make it easy to sort those transactions in a plain spreadsheet, which is exactly why you usually want to convert QBO to Excel.",
      bodyLink: { lead: "If the file you have is an .ofx statement from a bank rather than a .qbo from QuickBooks, ", text: "OFX to Excel", tail: " converts that instead.", to: "/ofx-to-excel" },
      citation: {
        lead: "OFX itself is maintained by the ",
        text: "Financial Data Exchange",
        tail: ", whose OFX Work Group reports that \"more than 7,000 banks and brokerages use OFX\".",
        href: "https://financialdataexchange.org/about-fdx/ofx-work-group/",
      }
    },
    dataFields: {
      title: "What Data Does the Converter Extract?",
      intro: "The XLSX and CSV output include the fields you need to reconcile and analyze transactions. Each transaction becomes a row, so you can filter by date, total up an account, or match entries against a bank statement. Not every conversion job needs every column, but these cover the common cases. The fields are:",
      fields: [
        { name: "Date", desc: "when the transaction posted." },
        { name: "Transaction Type", desc: "the kind of entry, like a debit or a payment." },
        { name: "Amount", desc: "the signed value of the transaction." },
        { name: "Name", desc: "who the transaction was for, taken from the payee value when available." },
        { name: "Memo", desc: "any note attached to the entry." },
        { name: "Transaction ID", desc: "a reference value for the transaction." },
        { name: "Account", desc: "the account it belongs to." }
      ],
      closing: "That is enough to do monthly reconciliation, filter and sort records, or hand a clean table to your accountant. When you export these columns, they are what you work with, and they come straight from the source file. If you are moving the data into another program, the CSV version is the friction-free option, because it drops the formatting and just gives you the values."
    },
    shouldConvert: {
      title: "Should I Convert QBO to Excel?",
      intro: "If your goal is to convert QBO to Excel for monthly reconciliation, or to get your transactions into a spreadsheet you can shape, this is the right tool.",
      whenTitle: "It makes sense when you want to",
      whenItems: [
        "reconcile monthly bank activity",
        "send transaction detail to your accountant",
        "filter and sort records in Excel",
        "build a simple cash-flow report",
        "pass transactions to another system",
        "keep a table your whole team can read"
      ],
      notTitle: "It is not a substitute for QuickBooks",
      notItems: [
        "it is not a full company ledger backup",
        "it does not replace QuickBooks accounting",
        "the current version handles a single QBO file",
        "it does not connect to your bank account",
        "it does not modify your original QBO file",
        "it does not offer accounting advice"
      ]
    },
    formatCompare: {
      title: "XLSX vs CSV: Which Output Should I Download?",
      xlsxTitle: "XLSX",
      xlsx: "XLSX is the easiest choice for opening transaction data in Excel, filtering rows, and sorting records. The file comes as a single sheet, so you can add your own formulas and summaries after the conversion. That makes it a good fit when you want to build a monthly report or a cash-flow view on top of the exported rows.",
      xlsxLink: { lead: "For more on the workbook output, see ", text: "QBO to XLSX", tail: ".", to: "/qbo-to-xlsx" },
      csvTitle: "CSV",
      csv: "CSV is a lightweight plain-text format that works well with spreadsheets, databases, scripts, and accounting tools. It keeps the data simple, so it is easy to import into a tool that expects a clean two-dimensional table rather than a formatted workbook.",
      csvLink: { lead: "For more on the plain-text output, see ", text: "QBO to CSV", tail: ".", to: "/qbo-to-csv" },
      judgment: "After the conversion you can download either format. Whether you convert QBO to Excel for a quick check or to hand off to accounting, pick the format that fits the next step. Use XLSX when you are going to keep working in Excel, and CSV when you need to import the data into another tool or a database."
    },
    features: {
      title: "Why Use This QBO to Excel Converter?",
      subtitle: "A small tool built around this conversion for real bookkeeping.",
      items: [
        { title: "Local processing", description: "Your QBO file is processed locally and is not uploaded to our server, which is what keeps the whole thing private." },
        { title: "XLSX export", description: "Get a workbook you can open straight in Excel. The output lands as a single sheet, ready for you to filter, sort, or build your own totals." },
        { title: "CSV export", description: "Get a plain-text table ready to import elsewhere. Because it is unformatted, it drops cleanly into a database, a script, or another accounting tool." },
        { title: "No QuickBooks installation required", description: "You do not need a QuickBooks installation to run the conversion. If you have a QBO file sitting in an email or a download folder, you can do the conversion here without buying or installing anything." },
        { title: "Single-file workflow", description: "Drop in one .qbo file and get back a clean result. This release is focused on a single file at a time, so the flow stays simple and predictable." },
        { title: "Transaction field extraction", description: "We pull out date, amount, name, memo, and more. Each transaction becomes a row with the fields you actually need to reconcile it." },
        { title: "Privacy-focused", description: "Your financial data is processed locally, not uploaded. You do not have to worry about who else might see a file full of your bank activity." },
        { title: "Ready-to-download output", description: "Once it converts, you can download the file directly without an extra processing step." }
      ]
    },
    appFeatures: {
      title: "How the Converter Works",
      subtitle: "A closer look at what happens when you convert QBO to Excel from a QBO file.",
      items: [
        {
          title: "Upload and parse",
          subtitle: "Drop in a QBO file",
          description: "Drag a .qbo file into the box or pick it from your device. That is all the setup a conversion needs—the converter reads the transaction records it finds.",
          highlights: ["Drag-and-drop upload", "Detects transaction records", "Shows the parsed count"]
        },
        {
          title: "What gets extracted",
          subtitle: "The transaction fields",
          description: "Each transaction becomes a row with the date, type, amount, name, memo, transaction ID, and account.",
          highlights: ["Date", "Type", "Amount", "Name / memo", "Transaction ID"]
        },
        {
          title: "XLSX vs CSV",
          subtitle: "Two output formats",
          description: "After the conversion you can download a spreadsheet for Excel or a plain-text CSV for importing into another tool.",
          highlights: ["XLSX for Excel", "CSV for import", "Ready to download"]
        },
        {
          title: "Privacy and boundaries",
          subtitle: "Local and single-file",
          description: "Everything runs in your browser. This release handles one file at a time and does not upload your data.",
          highlights: ["Local only", "Single file", "No server upload"]
        }
      ]
    },
    roadmap: {
      title: "What's coming next",
      body: "The current version converts one QBO or OFX file at a time. Coming next: batch workflows for multiple files and a paid Pro plan for higher-volume use. These are on the roadmap, not features in the current version. For now, the simplest way to get a QBO to Excel file is the single-file converter."
    },
    techStack: {
      title: "Formats and features",
      items: ["XLSX", "CSV", "QuickBooks QBO", "Local Processing", "Browser", "No install"]
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        { question: "How do I convert a QBO file to Excel?", answer: "Upload your .qbo file, let the conversion run in your browser, then download the XLSX result for use in Excel." },
        { question: "How do I convert QBO to CSV?", answer: "Upload the file, convert it in your browser, then download the CSV result." },
        { question: "How do I convert QBO to XLSX?", answer: "Upload the file, convert it in your browser, then download the XLSX result, which opens directly in Excel." },
        { question: "Do I need QuickBooks to use this?", answer: "No. The conversion runs in your browser, so you can convert without installing QuickBooks." },
        { question: "Is my financial data safe?", answer: "Yes. Your QBO file is processed locally and is not uploaded to our server." },
        { question: "What fields are in the output?", answer: "Date, transaction type, amount, name, memo, transaction ID, and account." },
        { question: "Is it free?", answer: "Yes, it is free to use. On a single QBO file, there is no charge." },
        { question: "Can I convert multiple QBO files?", answer: "The current version converts one file at a time." },
        { question: "Does it work with OFX files?", answer: "Yes. OFX statements convert the same way — open the free OFX to Excel converter to turn one into a spreadsheet." },
        { question: "What is the difference between XLSX and CSV?", answer: "XLSX opens neatly in Excel; CSV is a plain-text table that imports into many other tools." }
      ]
    },
    cta: {
      title: "Convert QBO to Excel now",
      subtitle: "Free to use, processed locally, with no QuickBooks installation required.",
      button: "Convert QBO to Excel now"
    },
    footer: {
      copyright: "© {year} QBOtoExcel. All rights reserved.",
      description: "QBOtoExcel",
      navTitle: "Company",
      qboTitle: "QBO",
      ofxTitle: "OFX",
      qifTitle: "QIF",
      csvTitle: "CSV",
      qboToExcel: "QBO to Excel",
      qboToCsv: "QBO to CSV",
      qboToXlsx: "QBO to XLSX",
      ofxToExcel: "OFX to Excel",
      ofxToXlsx: "OFX to XLSX",
      qfxToExcel: "QFX to Excel",
      qifToExcel: "QIF to Excel",
      qifToCsv: "QIF to CSV",
      csvToQif: "CSV to QIF",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      about: "About",
      contact: "Contact",
      aiToolzDirName: "AI Toolz Dir",
      whatIsAiToolsName: "What Is Ai Tools",
      nextLaunchTop1Winner: "Next Launch Top 1 Daily Winner",
      poweredByStartupFast: "Powered by Startup Fast",
      aiFindrName: "AI Findr Tools Directory",
      seewhatnewaiName: "seewhatnewai",
      approvedOnSaashub: "Approved on SaaSHub",
      aiImageDescriberName: "AI Image Describer",
      featuredOnNewTool: "Featured on NewTool.site",
      featuredOnTinyHunt: "Featured on TinyHunt",
      aiToolGoName: "AiToolGo",
      featuredOnAltern: "Featured on Altern",
      boworaFeaturedOn: "Featured on",
      boworaName: "Bowora",
      featuredOnLaunchedTools: "Featured on launched.tools",
      launchedToolsReviewed: "REVIEWED ✓",
      listedOnUnoDirectory: "Listed on Uno Directory",
      featuredOnAiAgentsDirectory: "QBOtoExcel - Featured on AI Agents Directory",
      aiAgentsDirectoryTitle: "Discover QBOtoExcel on AI Agents Directory",
      verifiedOnDang: "Verified on DANG!",
      listedOnSellWithBoost: "Listed on Sell With Boost",
      featuredOnSubmitAiTools: "Featured on SubmitAITools.org",
      featuredOnFuun: "Featured on Fuun.fun",
      featuredOnXinquji: "Featured on Xinquji.com",
      featuredOnAiheron: "Featured on AiHeron",
      aiheronTitle: "智鹭AI导航",
      featuredOnTwelveTools: "Featured on Twelve Tools",
      featuredOnToolpilot: "Featured on Toolpilot",
      featuredOnToolhunter: "Featured on Toolhunter",
    },
    common: {
      demoInterface: "Feature Demo Interface",
      techArchitecture: "Enterprise-grade technical architecture, production-verified",
      learnMore: "Learn More"
    }
  },
  formatPages: {
    qboToCsv: {
      metadata: {
        title: "QBO to CSV Converter – Export Transactions",
        description: "Turn a QuickBooks QBO file into a clean QBO to CSV download in your browser. One row per transaction for a spreadsheet, database, or accounting tool. Free.",
      },
      hero: { title: "QBO to CSV Converter", subtitle: "Convert a QuickBooks QBO file into a clean CSV transaction table in your browser." },
      howTo: {
        title: "How to Convert QBO to CSV",
        intro: "Use the converter when you need transaction values in a simple format that another spreadsheet, database, script, or accounting tool can import.",
        introLink: null,
        steps: ["Choose your .qbo file", "Run the conversion in your browser", "Download the CSV file"],
        closing: "The CSV contains one row per transaction and the fields read from the source file. You can open it in a spreadsheet, import it into a database, or pass it to another tool that works with comma-separated values."
      },
      about: {
        title: "What Is a QBO to CSV Conversion?",
        body: "QBO is a bank transaction format used by QuickBooks, while CSV is a plain-text table understood by many applications. Converting QBO to CSV gives you a portable copy of the transaction rows without wrapping them in a proprietary accounting workflow. This is useful when the next step is an import, a script, a data check, or a spreadsheet that does not need workbook formatting. The converter reads the QBO file locally, extracts the transaction records it can parse, and prepares a CSV download in your browser.",
        bodyLink: { lead: "If your statement arrives as an .ofx rather than a .qbo, ", text: "OFX to Excel", tail: " handles that format.", to: "/ofx-to-excel" },
      },
      useCases: {
        title: "When CSV Is the Right Output",
        intro: "CSV is a practical choice when you want the data to move cleanly between tools.",
        introLink: { lead: "If the program at the other end is asking for a .qif rather than a table, ", text: "CSV to QIF", tail: " turns the same rows into one.", to: "/csv-to-qif" },
        items: ["Import transaction rows into a database or reporting tool", "Open the data in a spreadsheet without carrying workbook styling", "Pass a simple table to a script or data-processing workflow", "Send a lightweight transaction export to an accountant or teammate", "Keep the source values easy to inspect and transform"]
      },
      format: {
        title: "What the CSV Contains",
        body: "Each parsed transaction becomes a row. The exported table includes the date, transaction type, amount, name, memo, transaction ID, and account when those values are present in the QBO record. CSV is intentionally simple: it does not create formulas, multiple worksheets, or presentation formatting. That makes it a good handoff format",
        bodyLink: { lead: "— use ", text: "QBO to XLSX", tail: " when your next step is a formatted Excel workbook.", to: "/qbo-to-xlsx" },
        points: [
          { title: "Plain-text table", body: "CSV stores rows and values in a format that many spreadsheets, databases, and scripts can read." },
          { title: "One transaction per row", body: "The converter maps each parsed QBO transaction to a row so you can filter or transform the data elsewhere." },
          { title: "Local processing", body: "The file is parsed in your browser and its QBO contents are not uploaded to our server." },
          { title: "Single-file workflow", body: "The current version handles one QBO file at a time and does not modify the original file." }
        ]
      },
      troubleshooting: {
        title: "Why CSV Columns Look Off, and How to Fix It",
        intro: "CSV is a plain-text format, so how it opens depends on the delimiter and the character encoding your spreadsheet assumes. The exported file is UTF-8 with a byte-order mark to help Excel read it correctly, but a few settings can still push columns into the wrong cells.",
        items: [
          { title: "Check the delimiter when you import", body: "This export separates columns with a comma. If every transaction lands in one cell, your spreadsheet is splitting on a different character. When you import, pick comma as the delimiter and the rows line up." },
          { title: "Why accented names and symbols matter", body: "The file begins with a UTF-8 byte-order mark, which is what tells Excel to read accented names and currency symbols correctly. If you see odd characters instead of a name, the file was opened with the wrong encoding rather than saved with bad data." },
          { title: "Open it explicitly instead of double-clicking", body: "In some regions a double-click opens the file in a locale-aware editor that assumes a semicolon separator. Open the CSV inside your spreadsheet and set the import options yourself, choosing comma and text format for the ID and account columns so no value loses its formatting." }
        ],
        citation: {
          lead: "The record format our export follows is the one RFC 4180 documents: \"Each record is located on a separate line, delimited by a line break (CRLF).\" See ",
          text: "RFC 4180",
          tail: " (IETF, October 2005).",
          href: "https://www.rfc-editor.org/rfc/rfc4180.html",
        }
      },
      scenarios: {
        title: "Ways to Put the CSV to Work",
        intro: "Because CSV is just plain rows, it fits into almost any tool that expects a table. A few everyday situations where the export saves time:",
        items: [
          "Reconcile in the spreadsheet you already use. Drop the rows into Google Sheets or Excel for a quick look at pending and posted transactions before you attach them to a client or a report.",
          "Feed an existing script or connector. If you already run a small bookkeeping script or a data connector, the rows go straight in without reformatting into a workbook first — no styling, just values.",
          "Send a lightweight export to your accountant. A CSV is easy to review and easy to pull into whatever tool your accountant prefers, without forcing them to use your own workbook layout."
        ]
      },
      faq: {
        title: "QBO to CSV Questions",
        items: [
          { question: "How do I convert QBO to CSV?", answer: "Choose a .qbo file, run the conversion in your browser, and download the CSV result." },
          { question: "What fields are included in the CSV?", answer: "The output can include date, transaction type, amount, name, memo, transaction ID, and account from each parsed transaction." },
          { question: "Can I open the CSV in Excel?", answer: "Yes. CSV is a standard table format that Excel and many other spreadsheet applications can open." },
          { question: "Is my QBO file uploaded?", answer: "No. The QBO file is processed locally in your browser and is not uploaded to our server." },
          { question: "Why do my CSV columns show up misaligned?", answer: "The export uses a comma as the separator. If your spreadsheet imports a different delimiter, the columns shift. Choose comma as the delimiter when you import and the rows align." },
          { question: "Should I choose CSV or XLSX?", answer: "Choose CSV for a simple import or data handoff. Choose XLSX when you want to continue working in an Excel workbook." }
        ]
      },
      cta: { title: "Convert your QBO file to CSV", subtitle: "Free to use, processed locally, and ready for the next tool in your workflow.", button: "Convert QBO to CSV now" }
    },
    qboToXlsx: {
      metadata: {
        title: "QBO to XLSX Converter – Export to Excel",
        description: "Convert a QuickBooks QBO file to a QBO to XLSX workbook in your browser. Each transaction becomes a row in Excel, ready to sort, filter, and total up.",
      },
      hero: { title: "QBO to XLSX Converter", subtitle: "Convert a QuickBooks QBO file into an Excel-compatible XLSX workbook in your browser." },
      howTo: {
        title: "How to Convert QBO to XLSX",
        intro: "Choose XLSX when you want to continue working with your transaction data in Microsoft Excel or another workbook application.",
        introLink: { lead: "Prefer a plain-text table? ", text: "QBO to CSV", tail: " converts the same file to CSV.", to: "/qbo-to-csv" },
        steps: ["Choose your .qbo file", "Run the conversion in your browser", "Download the XLSX workbook"],
        closing: "The generated workbook gives each parsed transaction its own row. Open it in Excel to sort, filter, add formulas, or build the summary that fits your records."
      },
      about: {
        title: "What Is a QBO to XLSX Conversion?",
        body: "QBO is a QuickBooks bank transaction format, while XLSX is the modern workbook format used by Excel. Converting QBO to XLSX gives you a familiar spreadsheet file for reviewing and organizing transaction data outside the original accounting workflow. The converter reads the QBO contents in your browser, maps the transaction fields into a worksheet, and prepares the workbook for download.",
        bodyLink: { lead: "If your statement arrives as an .ofx rather than a .qbo, ", text: "OFX to Excel", tail: " handles that format.", to: "/ofx-to-excel" }
      },
      useCases: {
        title: "When XLSX Is the Right Output",
        intro: "XLSX is a useful choice when the next step involves spreadsheet work rather than a plain data import.",
        items: ["Review transactions in a familiar Excel workbook", "Sort and filter rows during a bank reconciliation", "Add your own formulas, totals, or summaries after export", "Prepare a readable transaction handoff for an accountant", "Build a simple cash-flow or bookkeeping report from the rows"]
      },
      format: {
        title: "What the XLSX Contains",
        body: "The current XLSX export contains one worksheet named Transactions. Each parsed transaction is represented as a row with the date, transaction type, amount, name, memo, transaction ID, and account when available. The converter does not create formulas, multiple sheets, or a finished accounting report. It gives you a clean starting workbook, and you can add the formulas, formatting, and summaries that match your own process after downloading it.",
        bodyLink: null,
        points: [
          { title: "Excel-compatible workbook", body: "The XLSX file opens in Excel and other applications that support the modern workbook format." },
          { title: "Single Transactions sheet", body: "The current export uses one worksheet so the transaction rows remain easy to inspect and filter." },
          { title: "Fields from the QBO record", body: "The worksheet can include date, type, amount, name, memo, transaction ID, and account." },
          { title: "Local processing", body: "The file is parsed in your browser and its QBO contents are not uploaded to our server." }
        ],
        citation: {
          lead: "The .xlsx container itself is Office Open XML, the format published as ",
          text: "ECMA-376",
          tail: ".",
          href: "https://ecma-international.org/publications-and-standards/standards/ecma-376/",
        }
      },
      fieldGuide: {
        title: "What Each Column in the Workbook Means",
        intro: "The XLSX file opens with a Transactions worksheet. Each row is one transaction, and the seven columns map to the fields parsed from your QBO file. A quick reference for what each one holds:",
        columnLabel: "Column",
        valueLabel: "What it holds",
        rows: [
          { field: "Date", description: "The posted date, shown as YYYY-MM-DD." },
          { field: "Type", description: "The transaction type from the QBO record, such as a debit or credit code." },
          { field: "Amount", description: "The signed transaction amount as a number, ready to sum or chart." },
          { field: "Name", description: "The name or payee linked to the transaction." },
          { field: "Memo", description: "The description or note that came with the transaction." },
          { field: "Transaction ID", description: "The unique identifier from the file (the FITID, or check number when no FITID was present)." },
          { field: "Account", description: "The account the transaction belongs to, taken from the QBO file." }
        ]
      },
      excelWorkflow: {
        title: "What to Do With the Workbook After You Export",
        intro: "The workbook is a clean starting point, not a finished report. Once you open it in Excel, a few quick steps turn the rows into the summary you need:",
        steps: [
          { title: "Turn the header row into a filter", body: "Select the header row and enable AutoFilter so you can narrow by type, amount, or account." },
          { title: "Sort to spot outstanding items", body: "Sort by the Date or Amount column to see the newest or largest transactions first." },
          { title: "Total up with SUM", body: "Highlight the Amount column and use AutoSum to get a running total for the visible rows." },
          { title: "Break it down with SUMIF", body: "Use SUMIF to add up every transaction of one type or in one account without moving a value." },
          { title: "Build a pivot table for a bigger picture", body: "Create a PivotTable over the range to group by month, type, or account and get a cash-flow breakdown." }
        ]
      },
      faq: {
        title: "QBO to XLSX Questions",
        items: [
          { question: "How do I convert QBO to XLSX?", answer: "Choose a .qbo file, run the conversion in your browser, and download the XLSX result." },
          { question: "Does the XLSX contain formulas?", answer: "No. The current export contains transaction values in one worksheet. You can add your own formulas and summaries in Excel afterward." },
          { question: "How many worksheets are created?", answer: "The current XLSX export contains one worksheet named Transactions." },
          { question: "Can I use the XLSX file in Excel?", answer: "Yes. XLSX is the standard modern workbook format for Excel and compatible spreadsheet applications." },
          { question: "Is my QBO file uploaded?", answer: "No. The QBO file is processed locally in your browser and is not uploaded to our server." },
          { question: "Does the workbook come with formatting or a finished report?", answer: "No. The export creates one plain Transactions worksheet with values only. You add the filters, formulas, and summaries you need in Excel afterward." }
        ]
      },
      cta: { title: "Convert your QBO file to XLSX", subtitle: "Open the workbook in Excel and continue with your own sorting, formulas, and summaries.", button: "Convert QBO to XLSX now" }
    },
    ofxToExcel: {
      metadata: {
        title: "OFX to Excel Converter – Free & Private",
        description: "Drop an OFX bank statement here and get a spreadsheet back. This free OFX to Excel converter runs in your browser, so your transactions are never uploaded.",
      },
      hero: {
        title: "OFX to Excel Converter",
        subtitle: "Convert OFX to Excel in your browser and get a spreadsheet you can sort, filter, and total up.",
      },
      converter: {
        uploadTitle: "Upload your OFX or QFX file",
        uploadDescription: "Drop an OFX or QFX file here or choose one from your device.",
        dropzone: "Drag and drop your .ofx or .qfx file here, or click to browse",
        fileHint: "Your file is processed locally and never uploaded.",
        convert: "Convert OFX file",
        converting: "Converting...",
        downloadExcel: "Download Excel",
        downloadCsv: "Download CSV",
        removeFile: "Remove file",
        privacy: "Your financial data stays in your browser.",
        success: "Converted {count} transactions successfully.",
        investmentNotice: "This is an investment statement, so only its cash transactions are included.",
        errors: {
          invalidFile: "Please choose a valid OFX or QFX file.",
          noTransactions: "No transactions were found in this OFX or QFX file.",
          noTransactionsInvestment: "No transactions were found. This looks like an investment statement — only its cash transactions can be converted, and this file has none."
        }
      },
      howTo: {
        title: "How to Convert OFX to Excel",
        intro: "Your bank hands you an .ofx file, not a spreadsheet. Excel will not open it cleanly, and retyping a statement is not an option. This converter reads the file in your browser and gives you a workbook back.",
        introLink: { lead: "If the file came from QuickBooks as a .qbo rather than from your bank as an .ofx, ", text: "QBO to Excel", tail: " is the converter you need.", to: "/" },
        steps: ["Choose your .ofx or .qfx file, or drag it onto the drop area", "Let the browser parse the statement — nothing is uploaded", "Download the XLSX workbook and open it in Excel"],
        closing: "The output is one worksheet named Transactions, with a row for every statement line. There is no sign-up and no upload step: the file stays on your machine, and you can close the tab when you are finished."
      },
      about: {
        title: "What Is an OFX File?",
        body: "OFX stands for Open Financial Exchange. Banks, credit unions, and brokerages use it to export statements, and it is the format behind the .ofx files you download from online banking. Most version 1.x files are SGML rather than XML: tags go unclosed and header values go unquoted, which is why tools that expect XML refuse to open them. Version 2.x is proper XML. This converter reads both. An OFX to Excel conversion is then mostly a flattening job — the statement is a nested list of transactions, and the spreadsheet is that same list laid out in rows.",
        bodyLink: { lead: "Quicken's version of the same format is called .qfx; the ", text: "QFX to Excel", tail: " page explains what one contains.", to: "/qfx-to-excel" },
        citation: {
          lead: "The Financial Data Exchange, whose OFX Work Group maintains the standard, describes that history the same way: \"OFX has evolved through the years from OFX 1.0, which used an SGML syntax, to the current OFX 2.2, which uses XML.\" The same page reports that \"more than 7,000 banks and brokerages use OFX\". See ",
          text: "the OFX Work Group",
          tail: ".",
          href: "https://financialdataexchange.org/about-fdx/ofx-work-group/",
        }
      },
      useCases: {
        title: "What an Exported Statement Lets You Do",
        intro: "Once the transactions are rows, the spreadsheet does the rest. None of it needs a formula you have to invent; a filter and a SUM cover most of it.",
        items: ["Reconcile the statement against your own records, line by line", "Total spending by month, payee, or account with a pivot table", "Catch duplicate or unusual charges that are easy to miss in a PDF", "Hand an accountant a workbook instead of a bank file they cannot open", "Check a loan or card balance against the bank's own running total"]
      },
      format: {
        title: "Why an OFX File Will Not Open in Excel Directly",
        body: "Double-clicking an .ofx file rarely ends well. Excel either shows a wall of SGML tags or asks for a schema you do not have. OFX is not a table format: it is a hierarchy where every transaction hangs off a statement block, and the amount, date, and payee each live in their own child element. Excel's XML import expects a flat, well-formed document plus a mapping, and an OFX 1.x file is neither flat nor well-formed. You can sometimes force it through the Data tab, but you will still be mapping nodes by hand and losing whatever does not match the pattern you guessed. That is the gap an OFX to Excel converter fills: it does the flattening and the mapping once, and hands you rows.",
        points: [
          { title: "OFX is a hierarchy, not a table", body: "Transactions nest inside statement blocks, so there are no rows for Excel to read." },
          { title: "OFX 1.x is not valid XML", body: "Unclosed tags and unquoted header values make a strict XML parser stop at the first line." },
          { title: "Excel wants a schema", body: "The XML import path needs a mapping you would have to build by hand before it shows anything." },
          { title: "Encoding varies by bank", body: "Accented names and currency symbols arrive differently depending on the institution." }
        ]
      },
      fieldGuide: {
        title: "What Each Column in the Spreadsheet Means",
        intro: "Every OFX to Excel export lands in the same shape: one Transactions sheet, one row per transaction, and seven columns taken straight from the OFX record.",
        columnLabel: "Column",
        valueLabel: "What it holds",
        rows: [
          { field: "Date", description: "The posted date, written as YYYY-MM-DD." },
          { field: "Type", description: "The transaction type from the OFX record, such as debit or credit." },
          { field: "Amount", description: "The signed amount as a number, ready to sum or chart." },
          { field: "Name", description: "The payee or name attached to the transaction." },
          { field: "Memo", description: "The description or note that came with the entry." },
          { field: "Transaction ID", description: "The FITID from the file, or the check number when the file had no FITID." },
          { field: "Account", description: "The account the transaction belongs to, taken from the OFX file." }
        ]
      },
      excelWorkflow: {
        title: "What to Do With the File in Excel",
        intro: "The workbook is a starting point, not a finished report. Four steps cover most of what people open a statement for:",
        steps: [
          { title: "Turn on AutoFilter", body: "Select the header row and enable AutoFilter to narrow the sheet by type, amount, or account." },
          { title: "Sort by date or amount", body: "Sorted by date the sheet reads like the statement; sorted by amount the largest charges surface first." },
          { title: "Total the Amount column", body: "AutoSum gives you a statement total in one click, which is the quickest check against your bank." },
          { title: "Pivot by month or account", body: "A PivotTable groups the rows by month, type, or account and turns them into a cash-flow view." }
        ]
      },
      faq: {
        title: "Questions About OFX Files",
        items: [
          { question: "Why will my OFX file not open in Excel?", answer: "Because OFX is not a spreadsheet format. Version 1.x files are SGML with unclosed tags, so Excel reads them as raw text instead of a table." },
          { question: "What is an OFX file?", answer: "It is a statement export used by banks and brokerages — Open Financial Exchange. Your bank usually offers it next to PDF and CSV in online banking." },
          { question: "Is this OFX to Excel converter free?", answer: "Yes. No account, no payment, and no per-file charge. Convert as many statements as you like." },
          { question: "Is my bank statement uploaded anywhere?", answer: "No. The file is parsed in your browser and never sent to a server. Close the tab and the statement is gone from memory." },
          { question: "What do I get in the spreadsheet?", answer: "One OFX to Excel run produces a single Transactions sheet: date, type, amount, name, memo, transaction ID, and account." },
          {
            question: "I have a .qbo file instead. Can I use this?",
            answer: "No — this page reads .ofx and .qfx files. A QuickBooks .qbo file needs the ",
            answerLink: { text: "QBO to XLSX", tail: " converter instead.", to: "/qbo-to-xlsx" }
          }
        ]
      },
      cta: { title: "Convert your OFX file to Excel", subtitle: "Free, local, and finished in a few seconds.", button: "Convert my OFX file" }
    },
    ofxToXlsx: {
      metadata: {
        title: "OFX to XLSX Converter – One Clean Sheet",
        description: "Convert a bank .ofx statement into a real .xlsx workbook: one clean sheet, sortable dates, actual numbers. Free, and the file never leaves your browser.",
      },
      hero: {
        title: "OFX to XLSX Converter",
        subtitle: "Convert OFX to XLSX in your browser and get a workbook with one clean sheet: sortable dates and amounts as actual numbers.",
      },
      converter: {
        uploadTitle: "Upload your OFX or QFX file",
        uploadDescription: "Drop an OFX or QFX file here or choose one from your device.",
        dropzone: "Drag and drop your .ofx or .qfx file here, or click to browse",
        fileHint: "Your file is processed locally and never uploaded.",
        convert: "Convert OFX file",
        converting: "Converting...",
        downloadExcel: "Download Excel",
        downloadCsv: "Download CSV",
        removeFile: "Remove file",
        privacy: "Your financial data stays in your browser.",
        success: "Converted {count} transactions successfully.",
        investmentNotice: "This is an investment statement, so only its cash transactions are included.",
        errors: {
          invalidFile: "Please choose a valid OFX or QFX file.",
          noTransactions: "No transactions were found in this OFX or QFX file.",
          noTransactionsInvestment: "No transactions were found. This looks like an investment statement — only its cash transactions can be converted, and this file has none."
        }
      },
      howTo: {
        title: "How to Convert OFX to XLSX",
        intro: "An .ofx file is a statement, not a spreadsheet. Excel will not open it cleanly, and retyping the rows is nobody's idea of a good afternoon. This converter reads it in your browser and hands back a real workbook.",
        introLink: { lead: "If you would rather start from the other end (what to do with the numbers once they are in Excel), the ", text: "OFX to Excel", tail: " guide covers that.", to: "/ofx-to-excel" },
        steps: ["Choose your .ofx or .qfx file, or drag it onto the drop area", "Let the browser parse the statement; nothing is uploaded", "Download the .xlsx and open it in Excel, Sheets, or Calc"],
        closing: "The download is a single worksheet named Transactions, one row per statement line. No sign-up, no upload: the file stays on your machine."
      },
      about: {
        title: "What Is an XLSX File?",
        body: "XLSX is the workbook format Excel has saved to by default since 2007. Under the hood it is a package of XML files zipped together, which is what lets a workbook store numbers as numbers, keep several sheets, and carry formatting. This converter writes one sheet, named Transactions, and nothing else: no formulas, no styling, no macros. An OFX to XLSX conversion is mostly a typing job, and that is the part worth getting right: amounts should land as real numbers you can sum, dates as sortable YYYY-MM-DD text, names and memos as plain text. It matters more than it sounds: a statement exported as plain text looks fine until you total a column and get zero.",
        citation: {
          lead: "Microsoft lists .xlsx as \"The default XML-based file format for Excel 2010 and Excel 2007\". See ",
          text: "File formats that are supported in Excel",
          tail: ".",
          href: "https://support.microsoft.com/en-us/excel/file-formats-that-are-supported-in-excel",
        }
      },
      useCases: {
        title: "Where the XLSX File Opens",
        intro: "The .xlsx is the one spreadsheet format nearly everything reads. The same download opens in all of these, no import wizard:",
        items: ["Excel on Windows and macOS, and Excel for the web", "Google Sheets: upload it and it opens as a native sheet", "LibreOffice Calc and Apple Numbers", "Bookkeeping tools that accept an .xlsx import", "An accountant or lender, who will ask for a spreadsheet rather than a bank file"]
      },
      format: {
        title: "OFX and XLSX Are Different Kinds of File",
        body: "OFX and XLSX are different kinds of file. An OFX statement is a stream of tagged records: each transaction nests inside a statement block, and the date, amount, and payee each live in their own tag. An XLSX workbook is a grid of cells. Excel can import XML, but it wants a flat, well-formed document and a mapping you build yourself. OFX 1.x, which many banks still export, is neither. That is the whole job of an OFX to XLSX converter: flatten the records into rows, map the tags to columns, and write the amounts as real numbers on the way in.",
        points: [
          { title: "A statement stream, not a grid", body: "Transactions nest inside statement blocks, so there are no rows for Excel to read." },
          { title: "SGML and XML, not OOXML", body: "OFX 1.x leaves tags unclosed; .xlsx is a zipped XML package Excel reads natively." },
          { title: "Amounts as numbers", body: "Amounts are written as signed numbers, so SUM and sorting behave. Dates are YYYY-MM-DD text, which sorts in the right order." },
          { title: "What the conversion leaves behind", body: "Only the seven transaction fields survive. Statement headers, balances, and brokerage positions stay in the original file." }
        ]
      },
      fieldGuide: {
        title: "What Each Column in the Workbook Means",
        intro: "Every OFX to XLSX conversion produces the same seven columns, taken straight from the transaction records.",
        columnLabel: "Column",
        valueLabel: "What it holds",
        rows: [
          { field: "Date", description: "The posted date, written as YYYY-MM-DD text that sorts in date order." },
          { field: "Type", description: "The transaction type from the file, usually DEBIT or CREDIT." },
          { field: "Amount", description: "The signed amount as a real number: money out negative, money in positive." },
          { field: "Name", description: "The payee or counterparty, as the bank wrote it." },
          { field: "Memo", description: "The free-text note that came with the entry, if any." },
          { field: "Transaction ID", description: "The FITID from the file, or the check number when the entry has no FITID." },
          { field: "Account", description: "The account the transaction belongs to, taken from the statement." }
        ]
      },
      excelWorkflow: {
        title: "Using the Workbook After You Download It",
        intro: "Nothing about the file needs setup. Four things cover the first five minutes:",
        steps: [
          { title: "Open it directly", body: "Double-click the .xlsx. Excel, Sheets, and Calc all open it without an import step." },
          { title: "Check the Amount column", body: "Amounts arrive as real numbers, so they right-align and SUM works. The date column is YYYY-MM-DD text and sorts in order." },
          { title: "Filter the rows", body: "Turn on AutoFilter on the header row to narrow the statement by type, month, or payee." },
          { title: "Save it or hand it on", body: "Keep the .xlsx if someone will edit it; export CSV only when another tool demands plain text." }
        ]
      },
      faq: {
        title: "Questions About OFX Files",
        items: [
          { question: "How do I convert OFX to XLSX?", answer: "Choose your .ofx or .qfx file, let the browser parse it, then download the .xlsx. No sign-up, nothing uploaded." },
          { question: "Why won't my OFX file open in Excel directly?", answer: "OFX is a statement stream (tagged records, not a table), so Excel reads it as raw text instead of rows. Your bank exports it next to PDF and CSV; converting it flattens those records into columns." },
          { question: "Is OFX to XLSX different from OFX to Excel?", answer: "Same conversion, two names. This page covers the file you get back: its format, columns, and where it opens. The OFX to Excel guide covers what to do with the numbers once they are in Excel." },
          { question: "Are the amounts in the workbook real numbers, or text?", answer: "Real numbers. The Amount column holds signed numeric values, so SUM, sorting, and charts work. Dates are different: they are YYYY-MM-DD text, which sorts correctly but is not an Excel date value." },
          { question: "Is my bank statement uploaded anywhere?", answer: "No. The workbook is assembled in your browser's memory; no part of the statement is sent to a server. Close the tab and it is gone." },
          {
            question: "I have a .qbo file instead. Can I use this?",
            answer: "No. .qbo is QuickBooks' own dialect; this page reads .ofx and .qfx only. For .qbo, use the ",
            answerLink: { text: "QBO to XLSX", tail: " converter instead.", to: "/qbo-to-xlsx" }
          }
        ]
      },
      cta: { title: "Convert your OFX file to XLSX", subtitle: "Free, local, and never uploaded.", button: "Convert my OFX file" }
    },
    qfxToExcel: {
      metadata: {
        title: "QFX to Excel Converter – For Quicken Users",
        description: "Use this free QFX to Excel converter to turn a Quicken .qfx statement into one clean Excel sheet in your browser. No upload, no account, and nothing to install.",
      },
      hero: {
        title: "QFX to Excel Converter",
        subtitle: "Convert QFX to Excel in your browser and get one clean sheet of Quicken transactions you can filter, sort, and hand to an accountant.",
      },
      converter: {
        uploadTitle: "Upload your QFX or OFX file",
        uploadDescription: "Drop a Quicken .qfx file here, or choose one from your device.",
        dropzone: "Drag and drop your .qfx or .ofx file here, or click to browse",
        fileHint: "Your file is processed locally and never uploaded.",
        convert: "Convert QFX file",
        converting: "Converting...",
        downloadExcel: "Download Excel",
        downloadCsv: "Download CSV",
        removeFile: "Remove file",
        privacy: "Your financial data stays in your browser.",
        success: "Converted {count} transactions successfully.",
        investmentNotice: "This is an investment statement, so only its cash transactions are included.",
        errors: {
          invalidFile: "Please choose a valid .qfx or .ofx file.",
          noTransactions: "No transactions were found in this QFX or OFX file.",
          noTransactionsInvestment: "No transactions were found. This looks like an investment statement; only its cash transactions can be converted, and this file has none."
        }
      },
      howTo: {
        title: "How to Convert QFX to Excel",
        intro: "A .qfx file is a transaction download from your bank, not a spreadsheet. Excel will not open it cleanly, and retyping a statement is not a plan. This converter reads it in your browser and hands back a workbook.",
        introLink: { lead: "If the file came from QuickBooks as a .qbo rather than Quicken as a .qfx, ", text: "QBO to XLSX", tail: " is the converter you need.", to: "/qbo-to-xlsx" },
        steps: ["Choose your .qfx file, or drag it onto the drop area", "Let the browser parse the statement; nothing is uploaded", "Download the .xlsx and open it in Excel, Sheets, or Calc"],
        closing: "What you get is one worksheet named Transactions, one row per line on the statement. No sign-up, no upload, and the file stays on your machine."
      },
      about: {
        title: "What Is a QFX File?",
        body: "A .qfx file is Quicken's version of OFX: the transaction file your bank, card or brokerage produces for Quicken. It is one of three names for the same kind of file. Inside is a list of transactions, each with a posted date, an amount, a payee, a type and an id. What is not inside is a table. A .qfx is a stream of tagged records, so Excel finds no rows to read. The converter reads those tags, keeps the fields it can map, and writes them out as rows. A QFX to Excel conversion is mostly that flattening job.",
        citation: {
          lead: "QFX is Quicken's dialect of OFX, the open standard maintained by the Financial Data Exchange. See ",
          text: "the OFX Work Group",
          tail: ".",
          href: "https://financialdataexchange.org/about-fdx/ofx-work-group/",
        }
      },
      useCases: {
        title: "What You Get Once It Is a Spreadsheet",
        intro: "Once the statement is rows, work you would do by eye becomes a column operation.",
        items: ["Check the rows against the balance Quicken shows for the same account", "Total spending by month, payee, or card without opening Quicken", "Hand the accountant a workbook rather than a .qfx they may not be able to open", "Search a year of transactions for a single payee in one pass", "Keep a plain spreadsheet copy that opens anywhere, long after the Quicken file is gone"]
      },
      format: {
        title: "QFX, OFX and QBO: Same Family, Different Names",
        body: "QFX, OFX and QBO are three names for one family of files. OFX, the Open Financial Exchange format, is the open version that banks and brokerages export; QFX is Quicken's version of it, and QBO is QuickBooks' version. The records inside have the same shape in all three: a date, an amount, a payee, a type and an id, wrapped in tags rather than columns. That is why none of them opens in Excel directly. Double-clicking a .qfx gives you a wall of tags, and Excel's XML import wants a flat document plus a hand-built mapping, which a .qfx is not. A QFX to Excel conversion removes that step: it walks the tagged records, maps them to columns, and writes the amounts as real numbers. A .qif is not one of those three names: it is Quicken's older export format, and it is plain text rather than tagged markup.",
        bodyLink: { lead: "If the file you have is a .qif rather than a .qfx or an .ofx, ", text: "QIF to Excel", tail: " reads that format instead.", to: "/qif-to-excel" },
        points: [
          { title: "One format, three names", body: "QFX is Quicken's take on OFX. The same statement would arrive as .ofx from a bank and .qbo from QuickBooks." },
          { title: "A record stream, not a grid", body: "Each transaction sits in its own tagged block, so there are no rows for Excel to find." },
          { title: "Excel reads the tags as text", body: "Open a .qfx and you see markup, not numbers, which is why a column total is impossible until the file is converted." },
          { title: "What survives the conversion", body: "The seven transaction fields. Statement headers, running balances and any brokerage positions stay in the original file." }
        ]
      },
      fieldGuide: {
        title: "What Each Column in the Workbook Means",
        intro: "Every QFX to Excel conversion writes the same seven columns, taken straight from the transaction records in the file.",
        columnLabel: "Column",
        valueLabel: "What it holds",
        rows: [
          { field: "Date", description: "The posted date, written as YYYY-MM-DD text, which sorts in date order." },
          { field: "Type", description: "The transaction type from the file, such as DEBIT, CREDIT or CHECK." },
          { field: "Amount", description: "The signed amount as a real number, negative for money out." },
          { field: "Name", description: "The payee or counterparty, as it was written in the file." },
          { field: "Memo", description: "The free-text note that came with the entry, when there is one." },
          { field: "Transaction ID", description: "The FITID from the file, or the check number when the entry has no FITID." },
          { field: "Account", description: "The account the transaction belongs to, taken from the statement." }
        ]
      },
      excelWorkflow: {
        title: "Using the Workbook After You Download It",
        intro: "The workbook opens like any other. Four things are worth doing first:",
        steps: [
          { title: "Open it directly", body: "Double-click the .xlsx. Excel, Sheets and Calc all read it without an import step." },
          { title: "Check the Amount column", body: "Amounts land as real numbers, so they right-align and SUM works. The date column is YYYY-MM-DD text and sorts in order." },
          { title: "Filter to one payee or month", body: "Turn on AutoFilter and narrow the statement the way you would in Quicken." },
          { title: "Reconcile against Quicken", body: "Compare a running total in the sheet with the balance Quicken shows for the same account." }
        ]
      },
      faq: {
        title: "Questions About QFX Files",
        items: [
          { question: "How do I convert QFX to Excel?", answer: "Choose your .qfx file, let the browser parse it, then download the .xlsx. There is no sign-up and nothing is uploaded." },
          { question: "Can Excel open a QFX file on its own?", answer: "No. A .qfx is a tagged transaction file, not a spreadsheet, so Excel shows the raw tags instead of rows. Converting it first gives Excel the columns it expects." },
          { question: "What program opens a QFX file?", answer: "Quicken reads a .qfx natively, and this converter reads it in the browser. Office software, Excel included, needs the file converted first." },
          { question: "Is QFX the same as OFX?", answer: "Yes. QFX is Quicken's version of OFX and QBO is QuickBooks' version; the records are the same, which is why one QFX to Excel converter can read a .qfx and a .ofx alike." },
          { question: "Is my QFX file uploaded anywhere?", answer: "No. The file is parsed in your browser and never sent to a server. Close the tab and the statement is gone from memory." },
          {
            question: "I have an .ofx file instead. Can I use this?",
            answer: "Yes. A .qfx and a .ofx are the same format under different names, and this page reads both. The ",
            answerLink: { text: "OFX to Excel", tail: " page covers that name in detail.", to: "/ofx-to-excel" }
          }
        ]
      },
      cta: { title: "Convert your QFX file to Excel", subtitle: "No account, no upload, and no software to install.", button: "Convert my QFX file" }
    },
    qifToExcel: {
      metadata: {
        title: "QIF to Excel Converter – No Upload Needed",
        description: "Use this QIF to Excel converter to turn a bank or Quicken .qif file into one sheet you can sort and total up. Nothing is uploaded, and no account is needed.",
      },
      hero: {
        title: "QIF to Excel Converter",
        subtitle: "Convert QIF to Excel in your browser and get one sheet of transactions, categories included, with nothing uploaded.",
      },
      converter: {
        uploadTitle: "Upload your QIF file",
        uploadDescription: "Drop a Quicken or bank .qif file here, or choose one from your device.",
        dropzone: "Drag and drop your .qif file here, or click to browse",
        fileHint: "Your file is processed locally and never uploaded.",
        convert: "Convert QIF file",
        converting: "Converting...",
        downloadExcel: "Download Excel",
        downloadCsv: "Download CSV",
        removeFile: "Remove file",
        privacy: "Your financial data stays in your browser.",
        success: "Converted {count} transactions successfully.",
        investmentNotice: "This is an investment file, so only its cash transactions are included.",
        errors: {
          invalidFile: "Please choose a valid .qif file.",
          noTransactions: "No transactions were found in this QIF file.",
          noTransactionsInvestment: "No transactions were found. This looks like an investment file; only its cash transactions can be converted, and this one has none."
        }
      },
      howTo: {
        title: "How to Convert QIF to Excel",
        intro: "A .qif file is not a spreadsheet. It is a list of transactions written as plain text, one record after another, so Excel opens it as a wall of text with no columns in it. Nothing here needs installing or signing up for: the file is read in your browser and the sheet is built there too.",
        steps: ["Choose your .qif file, or drag it onto the drop area", "Let the browser read the records; nothing is uploaded, and the file never leaves your machine", "Download the .xlsx, or the .csv if you would rather have plain text"],
        closing: "You get one worksheet named Transactions, one row per transaction, and seven columns at most. A date or an amount the file wrote in a way this could not read is carried over as the text it was, rather than guessed at or thrown away. An investment section is the one thing left out, and the result says so when that happens."
      },
      about: {
        title: "What a QIF File Looks Like Inside",
        body: "A QIF file is older than XML and it shows. There is no schema, no header, no quoting and no delimiters. A record is a run of plain lines, and the first character of each line says what the rest of that line is. Once you know that much, a .qif stops looking like noise. Here is the shape of a single transaction: a D line carrying the date, a T line carrying the amount, a P line carrying the payee, sometimes an M line with a memo and an L line with the category, and then a caret on a line of its own, which closes the record. That caret is the only structural punctuation the format has. Everything between two carets belongs to one transaction. Files are usually organised into sections. An account block near the top names the account the records came from, and a line beginning !Type: opens each section: !Type:Bank for a current account, !Type:CCard for a card, !Type:Cash for cash. Quicken writes the same shape for all of them. A QIF to Excel conversion can only work with what a file actually holds, which is why the rest of this page is as specific as it is.",
        citation: {
          lead: "The format is old, but it is not abandoned: Quicken's own help still documents ",
          text: "exporting data to a QIF file",
          tail: ", while noting that QIF is a legacy format being replaced over time by QXF.",
          href: "https://info.quicken.com/win/export-data-from-quicken",
        }
      },
      fieldGuide: {
        title: "The Letters a QIF Record Uses",
        intro: "Every QIF file is written in the same small alphabet, and it is worth knowing even if you never edit one by hand. The letter in front of a value is where the sheet got it, and it is the thing to look at when a QIF to Excel conversion leaves a cell as the text the file wrote rather than as a value it could read.",
        columnLabel: "Line begins with",
        introLink: { lead: "The same values are written by the plain CSV version of this page, if ", text: "a table without a workbook", tail: " is what you are after.", to: "/qif-to-csv" },
        valueLabel: "What it carries",
        rows: [
          { field: "D", description: "The date. Quicken writes it as 3/4/2026, and the file carries no clue whether that means March 4th or the 4th of March." },
          { field: "T", description: "The amount. Money out is negative in most files, but not in every one, which is why the converter reads the sign rather than assuming it." },
          { field: "P", description: "The payee: the name that appears on the register line." },
          { field: "M", description: "A memo or note, when the bank sent one along with the transaction." },
          { field: "L", description: "The category, or the account the money moved to when the record is a transfer. Nested categories arrive as Parent:Child." },
          { field: "N", description: "The check or reference number. In a card download this line is often simply absent." },
          { field: "^", description: "Not a field at all. The caret ends the record, and everything since the previous caret belongs to one transaction." },
          { field: "!Type:", description: "Also not a field. It opens a section: Bank, CCard, Cash, Oth A, Oth L, or Invst. Only the transaction sections are read." },
          { field: "!Account", description: "The account block, whose N line names the account its section belongs to. The converter copies that name into the Account column." }
        ]
      },
      format: {
        title: "QIF, CSV and OFX: Three Ways to Write Down a Transaction",
        body: "All three of these formats answer the same question, which is how you write a transaction down so that another program can read it. They answer it three different ways, and the differences explain almost every problem people run into when they try to open one of these files in Excel. A CSV is a grid. Commas separate the fields, the first line names them, and every spreadsheet has read that shape for decades. Because it already is a grid, Excel opens it directly. QIF is the oldest of the three. It dates from a time when files were read line by line, and it was built to be legible rather than to be parsed: a letter at the start of each line, a caret at the end of each record. It carries fields that a bank's CSV export often leaves out, such as the category and the check number. What it does not carry is a running balance or a currency. OFX came later, and it is what most banks export today. It is also a record stream rather than a grid, but its records are tagged with readable element names instead of single letters. So Excel opens a CSV directly and cannot open a .qif or an .ofx directly, because neither one has rows until something reads the records and lays them out. That laying out is the whole job here: a QIF to Excel conversion flattens records into rows, and invents nothing that was not already in the file.",
        points: [
          { title: "One purchase, three files", body: "The same coffee would be a row in a CSV, a set of lettered lines in a QIF, and a tagged block in an OFX file." },
          { title: "A QIF says what; a CSV says where", body: "One marks each field with a letter, the other relies on the order of the columns. Neither is better, but only one of them is a table." },
          { title: "What Excel actually needs", body: "A header row and rows under it. That is the entire reason this needs converting rather than importing." },
          { title: "What survives", body: "Amounts, dates, payees, memos, categories and check numbers all come through. A running balance does not, because the file never had one to lose." }
        ],
        citation: {
          lead: "QIF is the older of the two, and it is still in use. See ",
          text: "the format's background",
          tail: ", which notes that QIF predates OFX and remains widely used.",
          href: "https://en.wikipedia.org/wiki/Quicken_Interchange_Format",
        },
        // Placed here rather than at the top of the page: this is the point where the reader has
        // just compared the three formats and worked out that their file is the OFX one.
        bodyLink: { lead: "OFX is the one most banks hand out today. If that is what you actually have, ", text: "OFX to Excel", tail: " reads those files and writes the same kind of sheet.", to: "/ofx-to-excel" }
      },
      useCases: {
        title: "What the Sheet Lets You Do",
        intro: "Once a QIF to Excel conversion has run, the records are rows, and the things you would otherwise do by eye become column operations.",
        items: ["Check the sheet against the balance your bank or Quicken shows for the same account", "Total a year of spending by category, which is the field a bank CSV usually leaves out", "Filter to a single payee across several years without reading through the text", "Sort by amount to find the largest transactions in a statement you have not looked at since it arrived", "Hand your accountant a spreadsheet instead of a file they might not be able to open", "Keep a copy that still opens after the Quicken file behind it is gone"]
      },
      troubleshooting: {
        title: "What Does Not Make It Into the Sheet",
        intro: "A QIF file can hold things a transaction table cannot, and a converter that quietly invents a row for them is worse than one that says so. This one says so: an investment section is left out with a note in the result, and a date or an amount it cannot read is carried over as the text it was.",
        introLink: { lead: "It also only reads: there is no way here to produce a .qif file, so a spreadsheet cannot be turned back into one. That is a different tool, and ", text: "CSV to QIF", tail: " is where it lives.", to: "/csv-to-qif" },
        items: [
          { title: "Investment sections are left out", body: "A record in a !Type:Invst section describes a trade, not a payment: it has a security and a share count, and its total is not money in or out of the account. Reading it as a transaction amount would put a wrong figure in your sheet, so the whole section is skipped and the page tells you when that happened." },
          { title: "Dates it cannot read stay as the file wrote them", body: "QIF has no way of recording whether 03/04/2026 means March 4th or the 4th of March. Dates written with slashes are read the American way, because that is what Quicken writes. A date written with dots is read only when one of its numbers is above 12, since only then is there nothing to guess at. Anything else is carried over as the text the file had rather than guessed at, because a wrong date in a financial record is worse than one you can see is wrong." },
          { title: "Splits keep their total", body: "When one purchase is split across several categories, QIF stores the splits inside the record. They are not expanded into separate rows here: the transaction stays one row carrying its full amount, which keeps the row count matching your statement." },
          { title: "The lists are not transactions", body: "A QIF written as a full backup also carries the category list, the memorised transactions, the classes and the account list. None of those are transactions, so none of them end up in the sheet." },
          { title: "What this tool is not", body: "It reads QIF files. It does not write them and it does not repair them, and if a file has lost records then no converter can bring back what is no longer there." }
        ]
      },
      faq: {
        title: "Questions About QIF Files",
        items: [
          { question: "How do I convert QIF to Excel?", answer: "Choose your .qif file, let the browser read it, then download the .xlsx. If you would rather have a plain text table, the same result downloads as .csv as well. There is no sign-up and nothing is uploaded." },
          { question: "Can Excel open a QIF file on its own?", answer: "No. A .qif is a series of records closed by carets, not a table, so Excel shows you the raw text instead of rows and columns. Converting it first is what gives Excel something it can read." },
          { question: "What is the difference between QIF and CSV?", answer: "A CSV is a grid with a header line and comma-separated fields, and almost everything reads it. A QIF is a record format from Quicken: each field is marked by a letter at the start of a line, and each record ends at a caret. A QIF can carry categories and check numbers that a plain bank CSV usually leaves out." },
          { question: "Is QIF still used today?", answer: "Yes. Quicken still exports it, and its help pages still document how. The format is older than OFX, but it remains widely used. Old is not the same as gone." },
          { question: "Which columns will the spreadsheet have?", answer: "Date, Amount, Name, Memo, Category and Transaction ID, in that order, because those are the fields the records carry, plus an Account column when the file names the account. That is the set of columns a QIF to Excel conversion here writes, whoever produced the file. QIF has no transaction-type field, so there is no Type column giving you a column full of nothing." },
          { question: "Does it matter which bank or which version of Quicken wrote the file?", answer: "Not for reading it. The format is the same whoever wrote it, and every transaction section is converted: Bank, CCard, Cash, Oth A and Oth L. What does differ between files is how much they carry, since some send a category and a memo with each transaction and others send only the date and the amount." }
        ]
      },
      cta: { title: "Convert your QIF file to Excel", subtitle: "No account, no upload, and nothing to install.", button: "Convert my QIF file" }
    },
    csvToQif: {
      metadata: {
        title: "CSV to QIF Converter – Any Column Order",
        description: "Convert a bank CSV to QIF in your browser: match your own columns, check the rows, and import the result into Quicken or GnuCash. Nothing is uploaded.",
      },
      hero: {
        title: "CSV to QIF Converter",
        subtitle: "Convert CSV to QIF in your browser, matching the columns yourself and seeing the values before you download. Nothing is uploaded and no account is needed.",
      },
      howTo: {
        title: "How to Convert CSV to QIF",
        intro: "Two files, one direction: the spreadsheet you already have, and the Quicken file you need. A CSV to QIF conversion runs entirely in your browser, and the one thing it cannot work out on its own is which column holds which field.",
        introLink: { lead: "If the file you already have is a .qif, ", text: "the QIF to CSV converter", tail: " reads it without any column mapping, because a QIF names its own fields.", to: "/qif-to-csv" },
        steps: [
          "Choose your .csv file, or drag it onto the drop area",
          "Check the column matches; they are guessed from your header row, and every one of them can be changed",
          "Convert, then download the .qif and import it into your accounting program",
        ],
        closing: "You get every row this could read. A row whose date or amount cannot be read is left out and counted rather than guessed at, so if the number of transactions is not what you expected, the result panel says how many were dropped.",
      },
      fieldGuide: {
        title: "What Each Match Writes Into the File",
        intro: "A CSV explains itself: the first row names the columns. A QIF has no such row. A record is a short list of lettered lines, and the letter is the only thing that says what the line means, so there is nowhere in the file to record that the third column held the payee. That decision has to be made here, once, before a CSV to QIF conversion writes anything. Every match below is guessed from your header row and shown for you to change, and if your file has no header row at all, the switch above the matches says so and every match is yours to set.",
        columnLabel: "You match",
        valueLabel: "What it becomes",
        rows: [
          { field: "Date", description: "The D line, written as M/D/YYYY. A row whose date cannot be read is left out rather than guessed at." },
          { field: "Amount", description: "The T line, at two decimal places, with the sign exactly as your column has it. This is the only number a QIF record carries." },
          { field: "Money in (credit)", description: "Only needed when your export splits money across two columns. Each side is read as an amount, and the sign comes from which column the figure sat in, so the money-in column lands positive and the money-out column negative." },
          { field: "Payee", description: "The P line. In a bank export this is usually the merchant or the description." },
          { field: "Memo", description: "The M line, written exactly as it stands, for a second line of description the payee field has no room for." },
          { field: "Category", description: "The L line. A bank CSV rarely has one, but a file you keep yourself usually does." },
          { field: "Number", description: "The N line. Cheque numbers, reference numbers and anything else you want to find again later; whatever the column holds is written as it stands." },
          { field: "Account", description: "Written as an !Account block before each group of records, naming the account on an N line. Leave it unmatched and the file opens one plain section instead." },
        ],
      },
      about: {
        title: "Why Not Let Quicken Read the CSV Directly?",
        body: "It can, and for some files that is the shorter route. Quicken's own help spells out the CSV it will take: ten columns, the first seven in exactly this order, starting with the date and the payee, and a bank's export is written to the bank's idea of a transaction rather than to that list. The same page adds two warnings worth knowing before you try. A CSV import does not check what it finds against what you already have, so importing one file twice gives you every transaction twice. And it does not build a transfer from a category, even when the cell holds a bracketed account name like [Checking]. A QIF is a format Quicken writes itself, both out and in, and GnuCash documents its own QIF import, so a CSV to QIF conversion is a way back to something those programs were built to read. It also puts the column question in front of you, before a number reaches the file.",
        citation: {
          lead: "The column list and both warnings are on Quicken's own help page: ",
          text: "Import transactions from .CSV file",
          tail: ".",
          href: "https://info.quicken.com/win/import-transactions-from-csv-file",
        },
      },
      format: {
        title: "What the .qif File Looks Like Inside",
        body: "A QIF is plain text, so you can open the file you get in any text editor and read it. Everything on this page is visible there, and it is worth a look before you import anything.",
        bodyLink: { lead: "If your problem is the other way round, and the file you have is a .qif you want back in a spreadsheet, ", text: "QIF to Excel", tail: " reads one in the opposite direction.", to: "/qif-to-excel" },
        points: [
          { title: "It opens with a line that names the record type", body: "!Type:Bank tells the program that the records which follow are banking records, and that is the only record type this writes. When you matched an account column, every group of records is preceded by an !Account block carrying the account name on an N line." },
          { title: "Each field is a lettered line", body: "D for the date, T for the amount, P for the payee, M for the memo, L for the category, N for the number, and a caret on a line of its own to close the record. Only D, T and the caret are always there; the rest appear when that column was matched and the row had something in it." },
          { title: "Dates and amounts go in in one shape", body: "The date is written as M/D/YYYY, month first and without leading zeros. The amount is written at two decimal places and keeps whatever sign it was given, whether that came from your column or from the money-in column. Both are worth checking in the preview above, which shows them exactly as they will be written." },
          { title: "How the lines are separated", body: "Records are separated by CRLF line endings, and the file carries no byte-order mark, so the first character in it is the exclamation mark of the first line. Nothing is padded or wrapped." },
          { title: "Where the records land", body: "Quicken's QIF import does not create the account for you. The one you import into has to exist in your file first, and you pick it in the import dialog; Quicken's help says so directly. Any account type can receive these records, so a credit card or a savings account takes them as readily as a checking account." },
        ],
        citation: {
          lead: "Quicken's help covers the import dialog and the accounts it will offer: ",
          text: "What if all my accounts aren't listed in the QIF Import dialog?",
          tail: ".",
          href: "https://info.quicken.com/win/what-if-all-my-accounts-aren-t-listed-in-the-qif-i",
        },
      },
      troubleshooting: {
        title: "When the Import Does Not Go Right",
        intro: "Most problems here are visible before you import anything. The preview lists the values that will be written and marks any row the conversion would leave out, and the result panel counts those same rows.",
        items: [
          { title: "The account is not in the import dialog", body: "Quicken does not create the account during a QIF import. The one you import into has to exist in your file first, and you pick it in the dialog. Create the account, then run the import again." },
          { title: "A transaction is missing from the file", body: "Rows whose date or amount cannot be read are left out rather than guessed at, and the result panel counts them. The row is still in your spreadsheet; it simply never reached the QIF. Correct that cell and convert again." },
          { title: "Every amount has the wrong sign", body: "Two columns of money are easy to match the wrong way round, with the money-out column sitting in the Money in slot. Nothing complains afterwards: the rows import with the sign flipped. Swap the two matches and check the Amount column in the preview before you download." },
          { title: "Dates are going missing", body: "A date written with slashes or dashes is read month first, the American order, because that is what Quicken writes. A date written with dots is read only when one of its numbers is above 12, since only then there is nothing to guess at. A day-first export is the usual reason rows disappear." },
          { title: "An investment account will not convert properly", body: "Records are written as banking records whatever account they go into, so cash transactions arrive as they should. What cannot be produced is an investment transaction: a security and an action have no column to be matched from. A brokerage export will import as ordinary rows, not as buys and sells." },
        ],
      },
      faq: {
        title: "Questions About CSV to QIF Conversion",
        items: [
          { question: "What is the difference between CSV and QIF?", answer: "A CSV is a grid: rows of values, with the first row naming the columns. A QIF is a list of records, and a record is a handful of lettered lines with no column names anywhere in it. That difference is the reason a CSV to QIF conversion has to ask you about the columns: there is nowhere in a QIF to keep a header row." },
          { question: "Is QIF still used today?", answer: "Yes. Quicken still documents exporting a QIF and importing one, and GnuCash has a QIF import chapter in its own manual. It is decades old, it is plain text, and it is still a format those programs read." },
          { question: "Can I build the .qif in Excel by hand?", answer: "You can. A record is three to seven lines, and only the date, the amount and the closing caret have to be in it. The awkward parts are the ones a spreadsheet formula will not warn you about: the date has to be written as M/D/YYYY, and the amount has to carry the right sign. This tool reports the rows it dropped; it does not judge whether a sign is right, so read the Amount column in the preview before you download." },
          { question: "Can I script it instead?", answer: "You can, since the format is plain text and the rules above are nearly all of it. If you convert files like this often, a script earns its keep. For one file, matching a few columns by hand is quicker than writing and debugging one." },
          { question: "My bank puts the columns in a strange order. Will this still work?", answer: "Yes. Column order does not matter in a CSV to QIF conversion, because the match decides what each column is, not its position in the row. Header names are only used to guess the matches at the start; anything the guess gets wrong, or cannot recognise at all, is yours to set." },
        ],
      },
      cta: { title: "Convert your CSV file to QIF", subtitle: "No account, no sign-up, and nothing uploaded.", button: "Convert my CSV file" },
    },
    qifToCsv: {
      metadata: {
        title: "QIF to CSV Converter, Nothing Uploaded",
        description: "Convert a Quicken .qif file into a CSV table in your browser. See the columns you get, what the file keeps, and what it cannot carry, with nothing uploaded.",
      },
      hero: {
        title: "QIF to CSV Converter",
        subtitle: "Turn a Quicken .qif file into a table you can open in Excel, Sheets or Numbers. The file is read in this tab, and it is not sent anywhere.",
      },
      converter: {
        uploadTitle: "Choose your QIF file",
        uploadDescription: "Drop a Quicken, Money or GnuCash .qif file here, or pick one from your device.",
        dropzone: "Drag and drop your .qif file here, or click to browse",
        fileHint: "Read in this browser. Nothing is uploaded.",
        convert: "Convert QIF file",
        converting: "Converting...",
        downloadExcel: "Download Excel",
        downloadCsv: "Download CSV",
        removeFile: "Remove file",
        privacy: "Your file stays on this device.",
        success: "Converted {count} transactions successfully.",
        investmentNotice: "Investment sections are not read. The cash accounts in this file are.",
        errors: {
          invalidFile: "Please choose a valid .qif file.",
          noTransactions: "No transactions were found in this QIF file.",
          noTransactionsInvestment: "No transactions were found. Investing sections are not read, and this file has nothing else."
        }
      },
      howTo: {
        title: "How to convert QIF to CSV",
        intro: "Three steps, and the middle one is the one worth slowing down for.",
        steps: [
          "Choose your .qif file. It is read here in the browser, and nothing is sent to a server.",
          "Press Convert. Once the file has been read you get a count of the transactions it found, which is the first sign that the export was the one you meant to make.",
          "Download the CSV and open it in any spreadsheet program. The columns it will hold are listed further down this page."
        ],
        closing: "A QIF to CSV conversion reports what the file holds and nothing more, so a low count is usually the export's doing rather than the conversion's. A QIF file holds only the records it was exported with, and a date range picked at export time is the usual culprit.",
      },
      format: {
        title: "Two formats, one flat table",
        body: "A QIF file is a record format: transactions are blocks of coded lines, and one file can carry several accounts in sections. A CSV file is a single table with one row per transaction. This conversion is the step between them, and the only thing it decides is how a record becomes a row.",
        points: [
          { title: "One record, one row", body: "Each block of coded lines becomes one line in the table, with the value each field holds written into its own column. Nothing is recalculated on the way through." },
          { title: "The file follows a published rule", body: "Fields holding a comma, a quotation mark or a line break are wrapped in double quotes, and a quotation mark inside a field is written twice, which is what the CSV specification asks for." },
          { title: "Amounts arrive as numbers", body: "The amount column is numeric, so a spreadsheet totals it without cleaning the values first." },
          { title: "Dates arrive as text", body: "A date the reader can recognise is written as YYYY-MM-DD. One it cannot is kept word for word rather than repaired." }
        ],
        citation: { lead: "The rule the file follows is the CSV specification's: fields containing a comma, a quote or a line break are enclosed in double quotes, and a double quote inside one is escaped by doubling it. See ", text: "RFC 4180", tail: ", section 2.", href: "https://www.rfc-editor.org/rfc/rfc4180.html" },
      },
      fieldGuide: {
        title: "What each column holds",
        intro: "A QIF record carries more than a spreadsheet column can show. These are the columns a QIF to CSV conversion produces, in this order.",
        columnLabel: "Column",
        valueLabel: "Where it comes from",
        rows: [
          { field: "Date", description: "The record's date, written as YYYY-MM-DD when the file's format can be read. A date in a shape the reader does not recognise stays in the cell as the text the file held, so nothing is invented." },
          { field: "Amount", description: "The amount as a number, with the sign the file gave it. A whole-dollar amount loses its decimals: 99.00 arrives as 99." },
          { field: "Name", description: "The payee line, or the description a bank used for a deposit. It is written as the file spelled it." },
          { field: "Memo", description: "The note attached to the record, if one was written. It is carried over word for word." },
          { field: "Category", description: "The category line, including a subcategory when the file uses one. A class written after a slash comes through as part of the same value." },
          { field: "Transaction ID", description: "The number field, which holds a check number or a reference the exporting program chose." },
          { field: "Account", description: "The account the record belongs to. This column appears only when the file names its accounts; an export from a single register usually does not, and then the column is left out rather than filled with blanks." }
        ]
      },
      troubleshooting: {
        title: "What the table leaves behind",
        intro: "A flat table has no column for a few things a QIF file can hold, and a QIF to CSV conversion does not carry them.",
        introLink: { lead: "The opposite trip, turning a table back into Quicken, is ", text: "a different page", tail: " with its own column matching to do.", to: "/csv-to-qif" },
        items: [
          { title: "The cleared mark", body: "Records can be marked cleared or reconciled. It is a single letter in the file, it is not read, and it is not in the table, so a column cannot tell you which transactions you had already ticked off." },
          { title: "Split lines", body: "A transaction split across several categories is written as a group of lines per split. The record arrives as one row carrying the category on its main line, and the split detail does not come with it." },
          { title: "The account type", body: "The line that opens a section says whether it is a bank, credit card, cash or other account. It is read to find the records and then dropped, so it never becomes a column." },
          { title: "Investment records", body: "An investing section is not read at all. A file holding nothing else converts to an empty table, and the page says so instead of handing you a file with no rows in it." }
        ],
        citation: { lead: "All four are properties of the format rather than choices made here: the cleared marks, the split lines, the account types and the investing sections are each part of ", text: "the QIF format reference", tail: ", which is also where the field codes on this page come from.", href: "https://en.wikipedia.org/wiki/Quicken_Interchange_Format" },
      },
      excelWorkflow: {
        title: "Opening the CSV in a spreadsheet",
        intro: "The file is written to survive the trip into Excel, Sheets or Numbers. These are the parts that matter once it is open.",
        introLink: { lead: "The same values can also come out as ", text: "an Excel workbook", tail: " if you want formats and filters rather than plain text.", to: "/qif-to-excel" },
        steps: [
          { title: "A comma in a payee does not break the row", body: "The quoting rule above is doing its work here. A payee recorded as Smith, John and Co. stays in one cell instead of pushing the amount into the next column." },
          { title: "Accented names arrive intact", body: "The file opens with a byte-order mark and is written as UTF-8. Double-clicking it into Excel gives you the names as they were, not a row of question marks." },
          { title: "Excel may re-type the date column", body: "The dates are text in the file. Excel can decide for itself to show 2026-09-28 as a date, which is usually what you want and occasionally is not. Open the file through Data, then From Text/CSV, when you need to control it." },
          { title: "The amount column is numeric", body: "Sums and pivot tables work on it immediately. If 99 looks odd sitting next to 12.34, that is what currency formatting is for." }
        ]
      },
      useCases: {
        title: "Who converts a QIF file to CSV",
        intro: "A QIF to CSV conversion is usually the last step of leaving an old program, or the first step of trusting a new one.",
        items: [
          "You have stopped using Quicken and want the history in a file that outlives the subscription, so that whichever program you try next can read it.",
          "An accountant or a bookkeeper asked for the transactions in something they can open without installing anything, which means a table rather than another finance file.",
          "The records came out of Microsoft Money or GnuCash, and the program you are moving to reads CSV and has no idea what a QIF is."
        ]
      },
      about: {
        title: "About QIF, and where the conversion runs",
        body: "QIF is an old format, and Quicken's own help says so: it describes QIF as a legacy format and notes that it is being replaced over time by QXF. It is still documented and still exported, which is reason enough for a page like this one to exist. The conversion runs in the tab you are reading: the file is parsed here, the CSV is built here, and nothing is uploaded, so no copy of your statements sits on a server and there is no account to make before a QIF to CSV conversion will run.",
        citation: { lead: "Quicken's Windows help describes the format and what replaces it: ", text: "exporting financial data to a QIF file", tail: ".", href: "https://info.quicken.com/win/export-data-from-quicken" },
      },
      faq: {
        title: "QIF to CSV questions",
        items: [
          { question: "What is the difference between QIF and CSV?", answer: "QIF is a record format: each transaction is a block of coded lines, and one file can hold several accounts in sections. CSV is a single flat table with one row per transaction. Converting between them flattens the structure, which is why the account column in a QIF to CSV conversion appears on some files and not others." },
          { question: "Does converting a QIF file to CSV lose anything?", answer: "Four things do not come across: the cleared mark, split lines, the account type and any investing records. The date, amount, payee, memo, category and check number do, because a QIF file has a field for each of them." },
          { question: "Is QIF still used today?", answer: "Quicken's own help still documents it and still describes exporting to it, while calling QIF a legacy format that is being replaced over time by QXF. If you have a .qif file in front of you, that is what it is." },
          { question: "Why does my CSV have more columns than the last one I converted?", answer: "The account column is written only when the file names its accounts. A file exported from a single register does not name one, so that conversion has six columns and this one has seven." },
          { question: "Are the dates and amounts text or numbers?", answer: "The date is text, written as YYYY-MM-DD when it can be read. The amount is a number, so totals work without cleaning anything up first." },
          { question: "Can I convert a file I did not export myself?", answer: "Yes, as long as it uses the standard field codes that a QIF to CSV conversion reads. A code the reader does not recognise is ignored rather than treated as an error, and a record with neither a date nor an amount is skipped, since that is a section header rather than a transaction." },
          { question: "Does the file leave my computer?", answer: "No. The conversion runs in this tab, and that is the only place it happens." }
        ]
      },
      cta: {
        title: "Turn a QIF file into a table",
        subtitle: "No account, nothing uploaded, and no per-file cost.",
        button: "Convert my QIF file"
      },
    },
  },
  /* Copy for the CSV to QIF tool itself. The page's prose lives in `formatPages.csvToQif`. */
  csvToQif: {
    tool: {
      uploadTitle: "Choose your CSV file",
      uploadDescription: "Pick the spreadsheet you want to turn into a Quicken file.",
      dropzone: "Drag and drop your .csv here, or click to browse",
      fileHint: "Your file is processed locally and never uploaded.",
      removeFile: "Remove file",
      mapTitle: "Match the columns",
      mapDescription: "Tell the tool which column holds each field. They are guessed from your header row; change any that are wrong.",
      ignoreOption: "Don't use",
      moneyInColumn: "Money in (credit)",
      headerless: "This file has no header row",
      unnamedColumn: "Column {number}",
      skippedRow: "Left out",
      previewTitle: "First rows, as they will be written",
      previewStatus: "Status",
      convert: "Convert CSV file",
      download: "Download QIF",
      privacy: "Your data stays in your browser.",
      success: "Wrote {count} transactions to the QIF file.",
      skipped: "{count} rows were left out; they had no usable date or amount.",
      columns: {
        date: "Date",
        amount: "Amount",
        name: "Payee",
        memo: "Memo",
        category: "Category",
        transactionId: "Number",
        account: "Account",
      },
      errors: {
        invalidFile: "Please choose a valid .csv file.",
        empty: "That file has no rows.",
        noDate: "Choose which column holds the date.",
        noAmount: "Choose which column holds the amount.",
        noRows: "No row had both a date and an amount, so there is nothing to write.",
      },
    },
  },
  legal: {
    privacy: {
      metadata: {
        title: "Privacy Policy",
        description: "How QBOtoExcel handles your data. Every conversion runs locally in your browser; no financial data is uploaded to our servers.",
      },
      title: "Privacy Policy",
      updated: "Last updated: September 23, 2026",
      sections: [
        { heading: "Your data stays on your device", body: "QBOtoExcel converts your files entirely in your browser. Your file contents are never transmitted to our servers, so your financial data remains under your control at all times. The conversion runs locally, and the downloaded XLSX or CSV file is produced from data that never leaves your device." },
        { heading: "What we collect", body: "We do not collect, store, or process the contents of the files you convert. Because the conversion is client-side, we have no access to the transaction data itself. Where you allow it, we use Google Analytics to count page views and a small set of events about how the converter is used, and Microsoft Clarity to record how visitors move through the pages. Neither one receives your file's contents, its name, or your exact row count." },
        { heading: "Data retention", body: "We do not retain the files you convert or any derived conversion output. Since nothing is uploaded, there is nothing for us to store, archive, or delete on our side. Any temporary, non-identifying analytics data is kept only as long as needed for site operation and is not tied to your conversion activity." },
        { heading: "Cookies", body: "We use strictly necessary cookies for core site functionality, such as remembering your preferences or maintaining a session. Google Analytics and Microsoft Clarity set their own cookies only after you accept them, in the regions where we ask for a choice; the analytics_consent cookie then remembers that answer for 180 days, and clearing your cookies resets it. No cookie is used to track the contents of the files you convert." },
        { heading: "Third-party services", body: "The converter runs locally and does not send your file contents to any third party. Where we use service providers for site infrastructure or analytics, they receive only the page and interaction data described above and are bound by their own privacy obligations. The QBO converter does not upload file contents, and any transaction data you convert stays on your device." },
        { heading: "Children's privacy", body: "QBOtoExcel is not directed to children under the age of 13, and we do not knowingly collect information from them. Because we do not collect the contents of converted files or require an account to use the converter, we do not hold personal information from children." },
        { heading: "Your rights", body: "Depending on your jurisdiction, you may have rights to access, correct, or delete personal data. Because we do not store your conversion data, there is no personal data for us to access, correct, or delete in connection with your conversions. You can contact us at any time with questions about this policy or to exercise any rights you may have." },
        { heading: "Changes to this policy", body: "We may update this Privacy Policy from time to time to reflect changes in how the site operates or for legal reasons. When we make material changes, we will update the date shown at the top of this page. Continued use of the site after a change means you accept the updated policy." },
        { heading: "Contact", body: "If you have questions about this Privacy Policy or how your data is handled, please reach out via email. We are happy to clarify how the local conversion works and what we do and do not collect." },
      ],
    },
    terms: {
      metadata: {
        title: "Terms of Service",
        description: "The terms that govern your use of the QBOtoExcel converter, including a free-of-charge single-file allowance and provider disclaimers.",
      },
      title: "Terms of Service",
      updated: "Last updated: September 9, 2026",
      sections: [
        { heading: "Use of the service", body: "QBOtoExcel is provided as a browser-based tool for converting QBO bank transaction files to XLSX or CSV. You agree to use the service only for lawful purposes and only with files you are authorized to process. You are responsible for ensuring you have the right to convert any file you upload and that its use complies with applicable laws." },
        { heading: "Free usage", body: "The current version is free to use for a single QBO file at a time. Future releases may introduce paid plans for batch or higher-volume workflows, which will be governed by their own terms. You are not required to create an account to use the converter in its current form." },
        { heading: "No warranty", body: "The service is provided \"as is\" without warranty of any kind, express or implied. While we aim for accurate parsing of standard QBO files, we do not guarantee that every file will convert correctly, that the output will be complete, or that the service will be uninterrupted or free of errors. Always review the converted output against your original records." },
        { heading: "Limitation of liability", body: "To the fullest extent permitted by law, QBOtoExcel is not liable for any indirect, incidental, special, or consequential damages arising from your use of the converter, including any loss of data or financial loss. The converter is a convenience tool and is not a substitute for professional accounting or financial advice." },
        { heading: "Intellectual property", body: "The QBOtoExcel name, site design, and content belong to QBOtoExcel and are protected by applicable intellectual property laws. Your QBO files remain yours, and any XLSX or CSV file you generate belongs to you." },
        { heading: "Termination and suspension", body: "We may suspend or discontinue any part of the service at any time and without notice, including the introduction of usage limits or the removal of particular features. You may stop using the service at any time. Sections of these terms that by their nature should survive, such as disclaimers and limitations of liability, will continue to apply." },
        { heading: "Changes to these terms", body: "We may revise these Terms of Service from time to time to reflect changes in the service or for legal reasons. When we make material changes, we will update the date shown at the top of this page. Your continued use of the service after a change constitutes acceptance of the updated terms." },
        { heading: "Governing law", body: "These terms are governed by the laws applicable to the location where the service is operated, without regard to conflict-of-law principles. Any disputes arising from these terms or your use of the service will be resolved in the courts of that jurisdiction." },
        { heading: "Contact", body: "If you have questions about these Terms of Service, please get in touch via email and we will be glad to help." },
      ],
    },
  },
  validators: {
    user: {
      name: {
        minLength: "Name must be at least {min} characters",
        maxLength: "Name must be less than {max} characters"
      },
      email: {
        invalid: "Please enter a valid email address"
      },
      image: {
        invalidUrl: "Please enter a valid URL"
      },
      password: {
        minLength: "Password must be at least {min} characters",
        maxLength: "Password must be less than {max} characters",
        mismatch: "Passwords don't match"
      },
      countryCode: {
        required: "Please select country/region"
      },
      phoneNumber: {
        required: "Please enter phone number",
        invalid: "Invalid phone number format"
      },
      verificationCode: {
        invalidLength: "Verification code must be {length} characters"
      },
      id: {
        required: "User ID is required"
      },
      currentPassword: {
        required: "Current password is required"
      },
      confirmPassword: {
        required: "Please confirm your password"
      },
      deleteAccount: {
        confirmRequired: "You must confirm account deletion"
      }
    },
    blog: {
      title: {
        required: "Title is required",
        maxLength: "Title must be less than {max} characters",
      },
      slug: {
        maxLength: "Slug must be less than {max} characters",
        invalid: "Slug can only contain lowercase letters, numbers, and hyphens",
      },
      excerpt: {
        maxLength: "Excerpt must be less than {max} characters",
      },
      coverImage: {
        invalidUrl: "Please enter a valid URL for the cover image",
      },
      status: {
        invalid: "Status must be either draft or published",
      },
    },
    withdrawal: {
      amount: {
        required: "Please enter the withdrawal amount",
        positive: "Amount must be greater than 0",
      },
      paymentMethod: {
        required: "Please select a payment method",
      },
      paymentAccount: {
        required: "Please enter your payment account",
        maxLength: "Payment account must be less than {max} characters",
      },
    },
  },
  countries: {
    china: "China",
    usa: "United States",
    uk: "United Kingdom",
    japan: "Japan",
    korea: "South Korea",
    singapore: "Singapore",
    hongkong: "Hong Kong",
    macau: "Macau",
    australia: "Australia",
    france: "France",
    germany: "Germany",
    india: "India",
    malaysia: "Malaysia",
    thailand: "Thailand"
  },
  about: {
    metadata: {
      title: "About QBOtoExcel, a Free File Converter",
      description: "QBOtoExcel is a free browser-based converter for QuickBooks, bank and Quicken files: QBO, OFX, QFX and QIF into Excel or CSV, and a CSV back into QIF.",
    },
    title: "About QBOtoExcel",
    intro: "QBOtoExcel turns the transaction files your bank, card and accounting programs hand you into spreadsheets you can sort and total, and turns a spreadsheet back into a Quicken file. It is built and run by one person, and every conversion happens in your browser.",
    sections: [
      { heading: "What this site does", body: "Four statement formats come out as a table: QBO, OFX, QFX and QIF, each as an Excel workbook or a plain CSV with one row per transaction. One converter goes the other way, turning a spreadsheet of transactions into a Quicken .qif file, matching the columns you choose. There are seven converters in all, and each is a page of its own rather than one box that has to guess what you gave it." },
      { heading: "Why it exists", body: "A statement file is a record of what happened, written for a program to read rather than for a person to look at. Whether you want to sort a year of spending, total it by category, or check a month against the balance your bank shows, the first step is a table. That step is usually a paid download or an upload to somebody else's server. This site does that one step, in the browser, for free." },
      { heading: "How it works", body: "The conversion happens on your device. The file is read in the browser, the rows are built there, and the download is made from data that never left your machine. There is no upload step and no account, so there is no copy of your file on a server. What the site does collect is limited to what keeps it running, and the privacy page sets that out in full." },
      { heading: "What it does not do", body: "It is not accounting software, and it is not a backup of your books. It does not write entries into a ledger, reconcile an account, or connect to your bank. It also does not guess. A value it cannot read is never invented, and the two directions handle that differently: a QIF to Excel conversion carries an unreadable date or amount into the sheet as the text the file held, while a CSV to QIF conversion leaves that row out and reports how many it dropped." },
      { heading: "How these pages are written", body: "Every claim on this site is checked against the code that does the work. The column names, the file shapes, the limits, the wording of what a converter will and will not do: each one was verified before it was written, and corrected when it turned out to be wrong. If a page says a converter reports the rows it could not read, that converter really reports them." },
      { heading: "What it costs", body: "Converting a file is free, with no account and no limit per file. A Pro plan is planned for batch conversion, early access to new features and priority support. It is not available yet, and the pricing page will say so when it is." },
    ],
    contact: {
      heading: "Contact",
      body: "Questions, bug reports and data-handling questions are all welcome.",
      cta: "Contact Support",
    },
  },
  outputSpecs: {
    title: "Output Specs",
    intro: "What this conversion involves, in numbers.",
    columnLabel: "Specification",
    valueLabel: "Value",
    rows: [
      { field: "Fields per transaction row", description: "7" },
      { field: "Output formats", description: "2 — an XLSX workbook or a plain CSV table" },
      { field: "Statement tags read", description: "9 OFX tags — DTPOSTED, TRNTYPE, TRNAMT, NAME, PAYEE, MEMO, FITID, CHECKNUM, ACCTID" },
      { field: "Bytes of your file uploaded", description: "0 — the conversion runs entirely in your browser" },
      { field: "Practical statement size", description: "Tens of thousands of transactions — the output is assembled in your browser's memory, so very large files take longer" },
      { field: "Excel's worksheet ceiling", description: "1,048,576 rows by 16,384 columns — a limit of Excel itself, not of this converter" },
    ],
    source: {
      lead: "Microsoft lists \"Total number of rows and columns on a worksheet\" as 1,048,576 rows by 16,384 columns — see ",
      text: "Excel specifications and limits",
      tail: ".",
      href: "https://support.microsoft.com/en-us/excel/excel-specifications-and-limits",
    },
  },
  consent: {
    title: "Analytics cookies",
    body: "We would like to use Google Analytics and Microsoft Clarity to understand how the converter is used. Nothing about the files you convert is recorded.",
    privacy: "Privacy policy",
    accept: "Accept analytics",
    decline: "Decline",
  },
  breadcrumbs: {
    home: "Home",
    qboToCsv: "QBO to CSV",
    qboToXlsx: "QBO to XLSX",
    ofxToExcel: "OFX to Excel",
    ofxToXlsx: "OFX to XLSX",
    qfxToExcel: "QFX to Excel",
    qifToExcel: "QIF to Excel",
    qifToCsv: "QIF to CSV",
    csvToQif: "CSV to QIF",
    pricing: "Pricing",
    about: "About",
    privacy: "Privacy Policy",
    terms: "Terms of Service"
  },
  header: {
    navigation: {
      qboGroup: "QBO",
      ofxGroup: "OFX",
      qifGroup: "QIF",
      csvGroup: "CSV",
      qboToExcel: "QBO to Excel",
      csv: "QBO to CSV",
      xlsx: "QBO to XLSX",
      ofx: "OFX to Excel",
      ofxXlsx: "OFX to XLSX",
      qfxToExcel: "QFX to Excel",
      qifToExcel: "QIF to Excel",
      qifToCsv: "QIF to CSV",
      csvToQif: "CSV to QIF",
      ai: "AI Demo",
      premiumFeatures: "Premium Features",
      pricing: "Pricing",
      upload: "Upload",
      demos: "Demos",
      demosDescription: "Explore example features",
      blog: "Blog",
      affiliate: "Affiliate"
    },
    demos: {
      ai: {
        title: "AI Chat",
        description: "LLM chat with extensible design, multi-provider support. Login required."
      },
      aiImage: {
        title: "AI Image Generation",
        description: "AI image generation with extensible design, multi-provider support. Login required."
      },
      aiVideo: {
        title: "AI Video Generation",
        description: "AI video generation with extensible design, multi-provider support. Login required."
      },
      premium: {
        title: "Premium Features",
        description: "Route protection demo. Only paid users can access this page."
      },
      upload: {
        title: "File Upload",
        description: "File upload with extensible design, multi-provider support. Login required."
      }
    },
    auth: {
      signIn: "Sign In",
      getStarted: "Get Started",
      signOut: "Sign Out"
    },
    userMenu: {
      dashboard: "Dashboard",
      profile: "Profile",
      settings: "Settings",
      personalSettings: "Personal Settings",
      adminPanel: "Admin Panel"
    },
    language: {
      english: "English"
    },
    mobile: {
      themeSettings: "Theme Settings",
      languageSelection: "Language Selection"
    }
  },
}; 
