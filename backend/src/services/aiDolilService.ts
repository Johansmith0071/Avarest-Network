import OpenAI from 'openai';
import { env } from '../config/env.js';

export interface DolilInput {
  buyerName?: string;
  sellerName?: string;
  fatherOrHusbandName?: string;
  nid?: string;
  address?: string;
  dagNumber?: string;
  khotianNumber?: string;
  mouza?: string;
  landType?: string;
  landArea?: string;
  totalPrice?: string;
  date?: string;
}

const sectionOrder = ['শিরোনাম', 'ভূমিকা', 'পক্ষগণের বিবরণ', 'জমির তফসিল', 'আর্থিক শর্ত', 'আইনি ঘোষণা', 'সাক্ষী'];
const missing = '[তথ্য প্রয়োজন]';
const value = (input: DolilInput, key: keyof DolilInput) => input[key]?.trim() || missing;

function deterministicDolil(input: DolilInput) {
  return `${sectionOrder[0]}\nবিক্রয় দলিল\n\n${sectionOrder[1]}\nআজ ${value(input, 'date')} তারিখে নিম্নবর্ণিত পক্ষগণের মধ্যে এই বিক্রয় দলিল সম্পাদিত হলো।\n\n${sectionOrder[2]}\nবিক্রেতা: ${value(input, 'sellerName')}, পিতা/স্বামী: ${value(input, 'fatherOrHusbandName')}, জাতীয় পরিচয়পত্র: ${value(input, 'nid')}, ঠিকানা: ${value(input, 'address')}।\nক্রেতা: ${value(input, 'buyerName')}, ঠিকানা: ${value(input, 'address')}।\n\n${sectionOrder[3]}\nমৌজা: ${value(input, 'mouza')}; দাগ নম্বর: ${value(input, 'dagNumber')}; খতিয়ান নম্বর: ${value(input, 'khotianNumber')}; জমির ধরন: ${value(input, 'landType')}; জমির পরিমাণ: ${value(input, 'landArea')}।\n\n${sectionOrder[4]}\nমোট মূল্য: ${value(input, 'totalPrice')} টাকা। উল্লিখিত মূল্য গ্রহণের ভিত্তিতে বিক্রেতা ক্রেতার অনুকূলে জমির স্বত্ব, দখল ও ভোগদখলের অধিকার হস্তান্তর করলেন।\n\n${sectionOrder[5]}\nবিক্রেতা ঘোষণা করছেন যে প্রদত্ত তথ্যের বাইরে কোনো দাবি, দায় বা বিরোধ থাকলে তা যাচাই সাপেক্ষে সংশোধনযোগ্য। কোনো অনুপস্থিত তথ্য ${missing} হিসেবে চিহ্নিত থাকবে এবং মানব যাচাই ব্যতীত দলিল চূড়ান্ত করা যাবে না।\n\n${sectionOrder[6]}\n১। সাক্ষীর নাম ও স্বাক্ষর: ${missing}\n২। সাক্ষীর নাম ও স্বাক্ষর: ${missing}\nদলিল লেখক/মুহুরী: ${missing}`;
}

export async function generateDolil(input: DolilInput) {
  if (!env.OPENAI_API_KEY) return deterministicDolil(input);

  const openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  const completion = await openai.chat.completions.create({
    model: env.OPENAI_MODEL,
    temperature: 0.2,
    messages: [
      {
        role: 'system',
        content: `You draft formal Bangla legal dolil for Bangladesh Muhorri workflows. Do not invent facts. If a field is missing, write ${missing}. Use exactly these sections: ${sectionOrder.join(', ')}.`
      },
      {
        role: 'user',
        content: JSON.stringify(input)
      }
    ]
  });

  return completion.choices[0]?.message.content?.trim() || deterministicDolil(input);
}
