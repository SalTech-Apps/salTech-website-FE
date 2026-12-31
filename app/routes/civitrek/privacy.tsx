import { buildMetaTags } from "@/lib/seo";
import { JsonLd } from "@/components/seo";
import { webPageSchema } from "@/lib/jsonld";

const PAGE_TITLE = "Civitrek Privacy Policy";
const PAGE_DESCRIPTION =
	"Privacy policy for the Civitrek app on iPhone, iPad and Android. No accounts, no ads and no tracking.";
const CONTACT_EMAIL = "info@saltechapps.com";

export function meta({ location }: { location: { pathname: string } }) {
	return buildMetaTags({
		title: PAGE_TITLE,
		description: PAGE_DESCRIPTION,
		path: location.pathname,
	});
}

/**
 * Linked from the Civitrek app and its App Store and Google Play listings, so
 * keep this address stable. The text is static, with no loading state or
 * fade-in, so that it can be read without JavaScript.
 */
export default function CivitrekPrivacyPage() {
	return (
		<div className="min-h-screen bg-main-background pt-20 sm:pt-24 lg:pt-32 pb-12 sm:pb-20">
			<JsonLd
				data={webPageSchema({
					name: PAGE_TITLE,
					description: PAGE_DESCRIPTION,
					path: "/civitrek/privacy",
				})}
			/>
			<div className="mx-auto max-w-3xl px-4 sm:px-6">
				<h1 className="mb-4 font-heading text-heading-h1 text-main-text-headlines">
					{PAGE_TITLE}
				</h1>
				<p className="mb-8 sm:mb-10 text-secondary-text-body-paragraphs">
					Last updated: December 31, 2026
				</p>
				<article className="prose prose-invert max-w-none text-secondary-text-body-paragraphs prose-headings:text-main-text-headlines prose-a:text-primary-gold wrap-break-word">
					<p>
						Civitrek is published by Saltech Services LLC (“we”). This policy
						covers the Civitrek app for iPhone, iPad and Android.
					</p>

					<h2>We do not collect personal information</h2>
					<p>
						Civitrek does not ask for a name, email address, age, photo,
						location or voice, and players do not create an account.
					</p>

					<h2>What is saved on your device</h2>
					<p>
						The app saves your journey progress, your awards, and your choices
						for sound, text size and camera movement. We cannot see this
						information.
					</p>

					<h2>Backups</h2>
					<p>
						If you or your family use a device backup service, such as one from
						Apple or Google, it may include the app’s saved progress. That
						service’s own privacy policy applies.
					</p>

					<h2>No ads, tracking or purchases</h2>
					<p>
						Civitrek shows no ads, contains no purchases and does not track
						players.
					</p>

					<h2>App stores</h2>
					<p>
						Apple and Google may collect information when you download an app.
						Their privacy policies apply.
					</p>

					<h2>Children</h2>
					<p>
						Civitrek is made for young players, and we do not knowingly collect
						information from children. If you think a child has sent us personal
						information, for example by email, contact us and we will delete it.
					</p>

					<h2>Deleting your information</h2>
					<p>
						Deleting the app removes the progress saved on that device. Copies
						in a device backup are managed in your backup settings.
					</p>

					<h2>If you email us</h2>
					<p>
						We use your message and address only to reply, and delete them
						within 12 months.
					</p>

					<h2>Changes</h2>
					<p>
						If this policy changes, we will post the new version here with a new
						date.
					</p>

					<h2>Contact</h2>
					<p>
						Saltech Services LLC
						<br />
						<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
					</p>
				</article>
			</div>
		</div>
	);
}
