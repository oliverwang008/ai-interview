import Script from 'next/script';
import React from 'react';

const TermsConditions = () => {
  return (
    <div className="space-y-4">
      <div>
        <p>
          {`Welcome to AIOffer.me ("we", "our", "us"). By accessing or using our website, subdomain, and services (collectively, the "Services"), you agree to comply with and be bound by these Terms and Conditions.`}
        </p>
      </div>
      <div>
        <p>
          {`1. Acceptance of Terms: By registering for an account or using our Services, you confirm that you accept these Terms and Conditions and that you agree to comply with them. If you do not agree with these Terms, you must not use our Services.`}
        </p>
      </div>
      <div>
        <p>
          {`2. Subscription Services: Our Services are available on a subscription basis and may include features such as the generation of mock interviews based on user-provided resumes and job descriptions, and the AI-powered customization of resumes based on provided job descriptions. Subscription plans may offer various features, access levels, and usage limits as detailed in the subscription description.`}
        </p>
        <p className="ml-4">
          {`2.1 Subscription Validity: The features and functionalities granted through your subscription will remain valid until the expiry date of the subscription or until the subscription is renewed. Users are encouraged to utilize their granted features prior to the expiration of the subscription to maximize the benefits of their purchase.`}
        </p>
      </div>
      <div>
        <p>
          {`3. Payments: Subscription payments must be made in advance and may be processed through a third-party payment processor. You agree to pay all fees associated with your subscription promptly and understand that failure to do so may result in cancellation of your access to Services.`}
        </p>
      </div>
      <div>
        <p>4. AI-Powered Features:</p>
        <p className="ml-4">
          {`4.1 AI Interview Generation: The AI interview generation functionality provided within our Services is designed to assist users in preparing for job interviews by generating potential interview questions based on the provided resumes and job descriptions.`}
        </p>
        <p className="ml-8">
          {`4.1.1 AI Generation Limitation: It is important to understand that the questions generated through this functionality are based on AI interpretations of the provided resumes and job descriptions and do not always reflect the specific questions that may be asked in an actual interview.`}
        </p>
        <p className="ml-8">
          {`4.1.2 Feedback Purpose: The questions and related content provided by the AI interview generation system are intended solely for the purpose of interview preparation. They should not be interpreted or relied upon as an accurate prediction of the specific questions that will be asked in real interviews.`}
        </p>
        <p className="ml-4">
          {`4.2 AI Resume Customization: Our Services may also include an AI-powered feature that assists users in customizing their resumes based on the specific requirements and keywords found in the job descriptions they provide.`}
        </p>
        <p className="ml-8">
          {`4.2.1 AI Customization Assistance: This feature utilizes AI algorithms to analyze the job description and suggest potential modifications to the user's resume to better align with the stated requirements and increase its relevance to the specific job application.`}
        </p>
        <p className="ml-8">
          {`4.2.2 User Responsibility: While the AI resume customization feature is designed to provide helpful suggestions, users are ultimately responsible for reviewing and approving all changes made to their resumes. We do not guarantee that using the suggested customizations will result in a successful job application or interview.`}
        </p>
      </div>
      <div>
        <p>5. User Responsibilities:</p>
        <p className="ml-4">
          {`5.1 Compliance: You agree to use our Services in compliance with all applicable laws and regulations, as well as these Terms and Conditions.`}
        </p>
        <p className="ml-4">
          {`5.2 Account Security: You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.`}
        </p>
        <p className="ml-4">
          {`5.3 Content Accuracy: You are responsible for ensuring the accuracy and relevance of the resume and job description content you provide to our Services.`}
        </p>
      </div>
      <div>
        <p>
          {`6. Content Ownership and Intellectual Property: All content, features, and functionality on the Services, including but not limited to text, graphics, logos, and software, are the exclusive property of AIOffer.me and are protected by intellectual property laws.`}
        </p>
      </div>
      <div>
        <p>
          {`7. Limitation of Liability: To the maximum extent permitted by law, AIOffer.me will not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use or inability to use our Services.`}
        </p>
      </div>
      <div>
        <p>
          {`8. Changes to Terms: We may modify these Terms and Conditions from time to time. If we do, we will provide notice of such changes by posting the new Terms on this page. You should review these Terms periodically for any changes. Your continued use of the Services after changes are made constitutes your acceptance of the revised Terms.`}
        </p>
      </div>
      <div>
        <p>
          {`9. Contact Information: If you have any questions about these Terms and Conditions, please contact us at: support@olitech.org`}
        </p>
      </div>
      <Script id="gtag-event-helper" strategy="afterInteractive">
        {`
          function gtagSendEvent(url) {
            var callback = function () {
              if (typeof url === 'string') {
                window.location = url;
              }
            };
            gtag('event', 'button_click', {
              'event_callback': callback,
              'event_timeout': 2000,
            });
            return false;
          }
        `}
      </Script>
    </div>
  );
};

export default TermsConditions;