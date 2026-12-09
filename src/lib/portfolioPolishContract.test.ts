import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const cursorPath = new URL('../components/CustomCursor.tsx', import.meta.url);
const appPath = new URL('../App.tsx', import.meta.url);
const contentPath = new URL('../data/contentData.json', import.meta.url);
const s1Path = new URL('../components/S1Hero.tsx', import.meta.url);
const s3Path = new URL('../components/S3Experience.tsx', import.meta.url);
const s2Path = new URL('../components/S2About.tsx', import.meta.url);
const creatorPath = new URL('../components/S6ContentCreator.tsx', import.meta.url);
const headerPath = new URL('../components/Header.tsx', import.meta.url);
const cssPath = new URL('../index.css', import.meta.url);

test('custom cursor keeps only the particle canvas and never hides the native cursor', async () => {
  const source = await readFile(cursorPath, 'utf8');

  assert.doesNotMatch(source, /cursor:\s*none|CURSOR_STYLE_ID|ringRef|dotRef/);
  assert.doesNotMatch(source, /h-8 w-8 rounded-full|h-3 w-3 rounded-full/);
  assert.match(source, /<canvas/);
  assert.match(source, /spawnParticle/);
});

test('S1 removes the inactive quote-email block while retaining portfolio exploration', async () => {
  const source = await readFile(s1Path, 'utf8');

  assert.doesNotMatch(source, /Nhập email của bạn để nhận báo giá|NHẬN BÁO GIÁ/);
  assert.doesNotMatch(source, /handleSubmit|const \[email/);
  assert.match(source, /onClick=\{onExploreClick\}/);
  assert.match(source, /DỰ ÁN NỔI BẬT/);
});

test('slide completion hides the outgoing element before clearing its fade styles', async () => {
  const source = await readFile(appPath, 'utf8');
  const completion = source.indexOf('onComplete: () =>');
  const hideOutgoing = source.indexOf("display: 'none'", completion);
  const clearOutgoing = source.indexOf(
    "clearProps: 'transform,opacity,scale,pointerEvents'",
    completion
  );

  assert.ok(completion >= 0);
  assert.ok(hideOutgoing >= 0, 'outgoing slide must be hidden in onComplete');
  assert.ok(hideOutgoing < clearOutgoing, 'outgoing slide must hide before clearProps');
});

test('pixel wheel streams schedule one quiet-end transition without a global cooldown', async () => {
  const source = await readFile(appPath, 'utf8');
  const handleWheel = source.indexOf('const handleWheel =');
  const handleWheelEnd = source.indexOf('const handleTouchStart =', handleWheel);
  const wheelHandler = source.slice(handleWheel, handleWheelEnd);

  assert.doesNotMatch(source, /transitionInputLockUntilRef/);
  assert.doesNotMatch(source, /wheelHandoffRef|WheelHandoff/);
  assert.match(source, /const pendingPixelNavigationRef = useRef<PendingPixelSlideNavigation \| null>\(null\)/);
  assert.match(source, /lastEventAt \+ PIXEL_NAVIGATION_COMMIT_IDLE_MS/);
  assert.match(wheelHandler, /event\.deltaMode === 0 && pending\.direction === direction/);
  assert.match(wheelHandler, /schedulePixelSlideNavigation\(direction, now\)/);
});

test('S3 keeps the five approved roles in reverse-chronological order, newest first', async () => {
  const content = JSON.parse(await readFile(contentPath, 'utf8'));
  const companies = content.slides.s3.timeline.map((item: { company: string }) => item.company);

  assert.deepEqual(companies, [
    'CÔNG TY CỔ PHẦN Ô TÔ TMT',
    'CÔNG TY CỔ PHẦN CARNOW',
    'CÔNG TY CỔ PHẦN GOVI VIỆT NAM',
    'CÔNG TY CỔ PHẦN TẬP ĐOÀN BALIOGO',
    'BAZIC ENTERTAINMENT',
  ]);
});

test('S2 renders the supplied specializations from content data', async () => {
  const source = await readFile(s2Path, 'utf8');

  assert.match(source, /data\.specializations\.map/);
  assert.doesNotMatch(source, /Video Intro Event & Ảnh Chụp Event/);
});

test('creator and review cards share one responsive grid', async () => {
  const source = await readFile(creatorPath, 'utf8');

  assert.match(source, /grid-cols-1[^"']*md:grid-cols-3/);
  assert.match(source, /\.\.\.data\.videos, \.\.\.data\.reviewSection\.reviews/);
});

test('the nine-section desktop navigation waits until the widest breakpoint', async () => {
  const source = await readFile(headerPath, 'utf8');

  assert.equal(source.match(/hidden 2xl:flex/g)?.length, 2);
  assert.equal(source.match(/2xl:hidden/g)?.length, 2);
  assert.match(source, /2xl:mx-0/);
});

test('S3 renders one compact vertical timeline without duplicated employer UI', async () => {
  const source = await readFile(s3Path, 'utf8');

  assert.doesNotMatch(source, /GAPO Social|VOV World|ĐƠN VỊ ĐÃ CÔNG TÁC|lg:sticky/);
  assert.match(source, /const startYear =/);
  assert.match(source, /const endYear =/);
  assert.match(source, /data-s3-root/);
  assert.match(source, /data-s3-header/);
  assert.match(source, /data-s3-grid/);
  assert.match(source, /data-s3-left/);
  assert.match(source, /data-s3-timeline/);
  assert.match(source, /data-s3-timeline[^>]*className="[^"]*space-y-3/s);
  assert.doesNotMatch(source, /data-s3-timeline[^>]*grid-cols-2/s);
});

test('S3 desktop fit uses an explicit width-and-height gate without hiding content', async () => {
  const source = await readFile(cssPath, 'utf8');
  const mediaStart = source.indexOf('@media (min-width: 1280px) and (min-height: 720px)');
  const nextMedia = source.indexOf('@media', mediaStart + 1);
  const gatedRules = source.slice(mediaStart, nextMedia >= 0 ? nextMedia : undefined);

  assert.ok(mediaStart >= 0, 'compact S3 requires the approved desktop gate');
  assert.match(gatedRules, /\[data-s3-root\]/);
  assert.match(gatedRules, /\[data-s3-header\]/);
  assert.match(gatedRules, /\[data-s3-grid\]/);
  assert.match(gatedRules, /\[data-s3-left\]/);
  assert.match(gatedRules, /\[data-s3-timeline\]/);
  assert.doesNotMatch(
    gatedRules,
    /overflow:\s*hidden|max-height|line-clamp|\n\s*height:\s*\d/
  );
});
