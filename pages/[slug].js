import connectDB from '../lib/mongodb';
import LinkModel from '../models/Link';

export default function RedirectPage() {
  // This page never renders on the client because we redirect from the server.
  return null;
}

export async function getServerSideProps(ctx) {
  const { slug } = ctx.params;
  try {
    await connectDB();
  } catch (err) {
    console.error('DB connect error (root-redirect):', err);
    return { props: { error: 'db', message: err.message } };
  }

  console.log('Root redirect request for slug:', slug);
  const link = await LinkModel.findOne({ slug });
  if (!link) {
    console.warn('Link not found for slug:', slug);
    return { props: { link: null, slug } };
  }

  try {
    const ip = ctx.req.headers['x-forwarded-for'] || ctx.req.socket.remoteAddress || '';
    const ref = ctx.req.headers.referer || ctx.req.headers.referrer || '';
    const ua = ctx.req.headers['user-agent'] || '';
    link.visits.push({ ip, referrer: ref, ua });
    await link.save();
  } catch (err) {
    console.error('Failed to record visit for', slug, err);
  }

  return {
    redirect: {
      destination: link.url,
      permanent: false,
    }
  };
}
