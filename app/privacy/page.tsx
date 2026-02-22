import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - LearnViet",
};

export default function PrivacyPage() {
  return (
    <div className="py-6 max-w-prose">
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/settings"
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          &larr; Settings
        </Link>
      </div>

      <h1 className="font-heading text-2xl font-bold text-gray-800 mb-4">
        Privacy Policy
      </h1>
      <p className="text-xs text-gray-400 mb-6">
        Last updated: February 2026
      </p>

      <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Summary
          </h2>
          <p>
            LearnViet is a free, ad-free language learning app. We do not collect,
            store, or transmit any personal data. All your learning progress is stored
            locally on your device.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Data Storage
          </h2>
          <p>
            Your learning progress, preferences, and settings are stored exclusively
            in your browser&apos;s local storage (or on your device for the mobile app).
            This data never leaves your device and is not accessible to us or any
            third party.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Data We Do NOT Collect
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Personal information (name, email, phone)</li>
            <li>Location data</li>
            <li>Device identifiers</li>
            <li>Usage analytics or tracking</li>
            <li>Advertising data</li>
            <li>Speech or audio recordings</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Speech Recognition
          </h2>
          <p>
            The speaking practice feature uses your device&apos;s built-in speech
            recognition API. Audio is processed locally on your device and is not
            sent to our servers. Speech recognition availability depends on your
            browser or device capabilities.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Audio Playback
          </h2>
          <p>
            Pronunciation audio files are served from the app and cached locally on
            your device for offline access. No external audio services are used.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Local Notifications
          </h2>
          <p>
            If you enable reminders, the app schedules local notifications on your
            device. These are managed entirely on-device and do not require a server
            connection.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Third-Party Services
          </h2>
          <p>
            LearnViet does not use any third-party analytics, advertising, or
            tracking services. There are no cookies, no tracking pixels, and no
            data sharing with third parties.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Data Deletion
          </h2>
          <p>
            You can delete all your data at any time by using the &quot;Reset All
            Progress&quot; option in Settings, or by clearing your browser&apos;s local
            storage. Uninstalling the app will also remove all stored data.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Children&apos;s Privacy
          </h2>
          <p>
            LearnViet is suitable for all ages. Since we do not collect any personal
            data, there are no special concerns regarding children&apos;s privacy.
            The app contains no ads, no in-app purchases, and no social features.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Changes to This Policy
          </h2>
          <p>
            If we update this privacy policy, changes will be reflected on this page
            with an updated date. Since we don&apos;t collect contact information,
            we cannot notify you directly of changes.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-gray-800 mb-2">
            Contact
          </h2>
          <p>
            If you have questions about this privacy policy, please visit our GitHub
            repository or contact us through the app store listing.
          </p>
        </section>
      </div>
    </div>
  );
}
