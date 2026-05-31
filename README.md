# Ghana Reads the Bible — Pro Vercel Package

This package is ready for **GitHub + Vercel**, which is the recommended deployment workflow.

## Recommendation: GitHub + Vercel

Use GitHub as the website source and Vercel as the host.

Why this is best:
- Every update is saved safely in GitHub.
- Vercel automatically redeploys when you update content.
- The CMS can update the GitHub content file.
- You can add a custom domain later.
- You can invite team members to help update the site.

## Included Features

- Ghana Reads the Bible landing page
- Uploaded logo and banner
- Registration form connected through a Next.js API route
- Google Sheets Apps Script template
- Live YouTube integration
- Donation section with PayPal, Stripe, Flutterwave, and Mobile Money links
- CMS at `/admin` using Decap CMS
- Editable website content in `content/site.json`

## Deploy on Vercel

1. Unzip this package.
2. Create a GitHub repository called `ghana-reads-the-bible`.
3. Upload the extracted files to the repository.
4. Go to Vercel and choose **Add New Project**.
5. Import the GitHub repository.
6. Use the default Next.js settings.
7. Click **Deploy**.

## Set up the Registration Form with Google Sheets

1. Create a Google Sheet.
2. In the Sheet, go to **Extensions > Apps Script**.
3. Open `setup/google-apps-script-registration.js` from this package.
4. Copy and paste the script into Apps Script.
5. Click **Deploy > New deployment > Web app**.
6. Set:
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Copy the Web App URL.
8. In Vercel, go to:
   - Project Settings > Environment Variables
9. Add:
   - Name: `GOOGLE_SHEETS_ENDPOINT`
   - Value: your Google Apps Script Web App URL
10. Redeploy the Vercel project.

## Set up YouTube Live

1. Get your YouTube video ID.
   - Example: for `https://www.youtube.com/watch?v=ABC123`, the video ID is `ABC123`.
2. Edit `content/site.json`.
3. Replace:
   `REPLACE_WITH_YOUTUBE_VIDEO_ID`
4. Commit the change to GitHub.
5. Vercel will redeploy automatically.

You can also update this later through the CMS after CMS authentication is configured.

## Set up Donation Links

Edit `content/site.json` and replace the payment links:

- PayPal donation link
- Stripe payment link
- Flutterwave payment link
- Mobile Money dial code or instructions link

Then commit the change to GitHub.

## CMS Setup

The CMS is available at:

`https://your-domain.com/admin`

Before using it:
1. Open `public/admin/config.yml`.
2. Replace:
   `YOUR-GITHUB-USERNAME/ghana-reads-the-bible`
   with your actual GitHub username and repository name.
3. Commit and redeploy.

Decap CMS uses GitHub login. You may need to configure OAuth depending on your hosting/account setup. A simpler option is to edit `content/site.json` directly in GitHub.

## Local Development

```bash
npm install
npm run dev
```

Open:

`http://localhost:3000`

## Important Files

- Homepage: `app/page.tsx`
- Registration API: `app/api/register/route.ts`
- Registration form: `app/components/RegistrationForm.tsx`
- Website content: `content/site.json`
- CMS config: `public/admin/config.yml`
- Google Sheets script: `setup/google-apps-script-registration.js`
