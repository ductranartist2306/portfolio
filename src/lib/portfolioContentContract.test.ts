import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { S6ContentCreator } from '../components/S6ContentCreator';

const content = JSON.parse(
  await readFile(new URL('../data/contentData.json', import.meta.url), 'utf8')
);

test('navigation follows the nine section portfolio order', () => {
  assert.deepEqual(
    content.navigation.map((item: { label: string; targetSlide: number }) => [
      item.label,
      item.targetSlide,
    ]),
    [
      ['Trang Bìa', 0],
      ['Giới Thiệu', 1],
      ['Kinh Nghiệm Làm Việc', 2],
      ['VJ / Content Creator', 3],
      ['Video Quảng Cáo', 4],
      ['Video TVC', 5],
      ['Sự Kiện & Community', 6],
      ['TikTok & Animation', 7],
      ['Liên Hệ', 8],
    ]
  );
});

// Value: protects=nav slots render their matching slide components; fails_when=the App JSX maps a slot to the wrong data or component; why_new=the data contract test does not inspect App composition; seam=none
test('App composes the nine slides in the declared navigation order', async () => {
  const app = await readFile(new URL('../App.tsx', import.meta.url), 'utf8');
  const slideOrder = [
    '<S1Hero',
    '<S2About',
    '<S3Experience',
    '<S6ContentCreator',
    '<S4Commercials',
    '<S5Animation',
    '<S8Events',
    '<S6TikTok',
    '<S9Contact',
  ].map((component) => app.indexOf(component));

  assert.equal(slideOrder.every((position) => position >= 0), true);
  assert.deepEqual(slideOrder, [...slideOrder].sort((a, b) => a - b));
  assert.match(app, /<S6ContentCreator\s+data=\{slidesData\.s10\}/s);
  assert.doesNotMatch(app, /<S7Reviews\s/);
});

// Value: protects=creator page renders all supplied video cards; fails_when=its map stops rendering one or more videos; why_new=content assertions alone don't cover component rendering; seam=none
test('creator page renders one usable card for each supplied video', () => {
  const markup = renderToStaticMarkup(
    React.createElement(S6ContentCreator, {
      data: content.slides.s10,
      isActive: true,
      reducedMotion: false,
    })
  );

  for (const video of [
    ...content.slides.s10.videos,
    ...content.slides.s10.reviewSection.reviews,
  ]) {
    assert.equal(markup.includes(video.title), true);
  }
  assert.equal((markup.match(/<button\b/g) ?? []).length, 6);
  assert.equal((markup.match(/data-showcase-focus/g) ?? []).length, 1);
  assert.doesNotMatch(markup, /VIDEO REVIEW SẢN PHẨM|PRODUCT REVIEW & ON-CAMERA CONTENT/);
});

test('header, hero, and contact roles include VJ in the supplied positioning', async () => {
  const header = await readFile(new URL('../components/Header.tsx', import.meta.url), 'utf8');

  assert.match(header, /EDITOR • FILMMAKER • VJ/);
  assert.equal(content.slides.s1.locationTag, 'HANOI, VIETNAM');
  assert.equal(content.brand.role, 'FILMMAKER • VJ / CONTENT CREATOR');
  assert.equal(content.slides.s1.subtitle, 'EDITOR - FILMMAKER - VJ');
  assert.equal(content.slides.s9.contactDetails.role, 'VIDEO EDITOR / FILMMAKER / VJ');
  assert.equal(
    content.slides.s2.headline,
    'SÁNG TẠO NỘI DUNG, DẪN CHUYỆN & SẢN XUẤT VIDEO'
  );
  assert.match(content.slides.s2.body, /vai trò Content Creator & VJ/);
  assert.ok(content.slides.s2.highlights.includes('Adobe Photoshop'));
});

test('the third product review uses the supplied TMT E-GREEN copy', () => {
  const tmtReview = content.slides.s10.reviewSection.reviews[2];

  assert.equal(tmtReview.title, 'TMT E-GREEN — Hệ Sinh Thái Trạm Sạc');
  assert.match(tmtReview.description, /giúp giữ chân người xem/);
  assert.doesNotMatch(tmtReview.description, /TODO/);
});

test('the second product review uses the supplied TMT eVAN 76 copy', () => {
  const evanReview = content.slides.s10.reviewSection.reviews[1];

  assert.equal(evanReview.title, 'TMT eVAN 76 — Automotive Short-form Review');
  assert.equal(evanReview.category, 'Content Creator, VJ & Video Editor (9:16)');
  assert.match(evanReview.description, /đánh giá trực diện mẫu van điện TMT eVAN 76/);
  assert.doesNotMatch(evanReview.description, /TODO/);
});

test('product reviews are included within the VJ / Content Creator page data', () => {
  assert.equal(content.slides.s10.reviewSection.reviews.length, 3);
  assert.equal(content.navigation.some((item: { label: string }) => item.label === 'Video Review Sản Phẩm'), false);
});

test('CarNow experience includes on-camera content work from the update notes', () => {
  const carNow = content.slides.s3.timeline.find(
    (experience: { company: string }) => experience.company === 'CÔNG TY CỔ PHẦN CARNOW'
  );

  assert.ok(carNow);
  assert.equal(carNow.period, '2024 - 2025');
  assert.ok(carNow.highlights.some((highlight: string) => /tham gia dẫn video/.test(highlight)));
});

test('TMT E-GREEN is the newest, first-listed experience and the creator page has three supplied videos', () => {
  const latestExperience = content.slides.s3.timeline[0];
  assert.equal(latestExperience.company, 'CÔNG TY CỔ PHẦN Ô TÔ TMT');
  assert.equal(latestExperience.role, 'Chuyên viên Media / VJ');
  assert.equal(latestExperience.period, '2026 - nay');

  const creatorVideos = content.slides.s10.videos;
  assert.deepEqual(
    creatorVideos.map((video: { title: string }) => video.title),
    [
      'Vietnam Mobility Show 2026 — Event Recap',
      'Wuling Darion — Chiến Dịch Ưu Đãi Tháng 11',
      'TMT E-Motor — Chính Sách Hợp Tác Đại Lý',
    ]
  );
  assert.deepEqual(
    creatorVideos.map((video: { youtubeUrl: string }) => video.youtubeUrl),
    [
      'https://youtube.com/shorts/JyFPNMFUr94?feature=share',
      'https://youtube.com/shorts/aiRPsxYmk-g?feature=share',
      'https://youtube.com/shorts/JRfefp35mhw?feature=share',
    ]
  );
});
