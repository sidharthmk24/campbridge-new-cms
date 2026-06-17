"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

export async function createNotice(formData: FormData) {
  const file = formData.get("imageFile") as File | null;
  let imageUrl = formData.get("image") as string || "/images/landing/blogs/1.png";

  if (file && file.size > 0) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const frontendPublicPath = path.join(process.cwd(), "..", "campbridge", "public", "images", "landing", "blogs");
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    const filePath = path.join(frontendPublicPath, filename);
    
    await fs.mkdir(frontendPublicPath, { recursive: true }).catch(() => {});
    await fs.writeFile(filePath, buffer);
    
    const cmsPublicPath = path.join(process.cwd(), "public", "images", "landing", "blogs");
    await fs.mkdir(cmsPublicPath, { recursive: true }).catch(() => {});
    await fs.writeFile(path.join(cmsPublicPath, filename), buffer).catch(() => {});

    imageUrl = `/images/landing/blogs/${filename}`;
  }

  await prisma.notice.create({
    data: {
      title: formData.get("title") as string,
      date: formData.get("date") as string,
      image: imageUrl
    }
  });
  revalidatePath("/notice-board");
}

export async function createGalleryImage(formData: FormData) {
  const file = formData.get("imageFile") as File | null;
  let imageUrl = formData.get("imageUrl") as string || "/images/media/gal1.png";

  if (file && file.size > 0) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const frontendPublicPath = path.join(process.cwd(), "..", "campbridge", "public", "images", "media");
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    const filePath = path.join(frontendPublicPath, filename);
    
    await fs.mkdir(frontendPublicPath, { recursive: true }).catch(() => {});
    await fs.writeFile(filePath, buffer);
    
    const cmsPublicPath = path.join(process.cwd(), "public", "images", "media");
    await fs.mkdir(cmsPublicPath, { recursive: true }).catch(() => {});
    await fs.writeFile(path.join(cmsPublicPath, filename), buffer).catch(() => {});

    imageUrl = `/images/media/${filename}`;
  }

  await prisma.galleryImage.create({
    data: {
      imageUrl: imageUrl
    }
  });
  revalidatePath("/gallery");
}

export async function createAchievement(formData: FormData) {
  const file = formData.get("imageFile") as File | null;
  let imageUrl = formData.get("image") as string || "/images/about/story.png";

  if (file && file.size > 0) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const frontendPublicPath = path.join(process.cwd(), "..", "campbridge", "public", "images", "achievements");
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;

    await fs.mkdir(frontendPublicPath, { recursive: true }).catch(() => {});
    await fs.writeFile(path.join(frontendPublicPath, filename), buffer).catch((err) => console.error("Frontend write failed:", err));

    const cmsPublicPath = path.join(process.cwd(), "public", "images", "achievements");
    await fs.mkdir(cmsPublicPath, { recursive: true }).catch(() => {});
    await fs.writeFile(path.join(cmsPublicPath, filename), buffer).catch(() => {});

    imageUrl = `/images/achievements/${filename}`;
  }

  await prisma.achievement.create({
    data: {
      title: formData.get("title") as string,
      description: (formData.get("description") as string) || "",
      image: imageUrl,
    }
  });
  revalidatePath("/student-achievement");
}

export async function createTestimonial(formData: FormData) {
  await prisma.testimonial.create({
    data: {
      text: formData.get("text") as string,
      author: formData.get("author") as string,
      rating: Number(formData.get("rating") ?? 5),
    }
  });
  revalidatePath("/testimonials");
}

export async function createFaculty(formData: FormData) {
  const file = formData.get("imageFile") as File | null;
  let imageUrl = formData.get("image") as string || "/images/about/facuilties/monisha.png";

  if (file && file.size > 0) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Save to the frontend's public directory so it can serve the image
    const frontendPublicPath = path.join(process.cwd(), "..", "campbridge", "public", "images", "about", "facuilties");
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    const filePath = path.join(frontendPublicPath, filename);
    
    // Ensure directory exists
    await fs.mkdir(frontendPublicPath, { recursive: true }).catch(() => {});
    
    // Write file to frontend
    await fs.writeFile(filePath, buffer);
    
    // Also save to CMS public directory so the CMS can show it in the list (optional, but good for local dev)
    const cmsPublicPath = path.join(process.cwd(), "public", "images", "about", "facuilties");
    await fs.mkdir(cmsPublicPath, { recursive: true }).catch(() => {});
    await fs.writeFile(path.join(cmsPublicPath, filename), buffer).catch(() => {});

    imageUrl = `/images/about/facuilties/${filename}`;
  }

  await prisma.faculty.create({
    data: {
      name: formData.get("name") as string,
      designation: formData.get("designation") as string,
      exp: formData.get("exp") as string,
      quals: formData.get("quals") as string,
      image: imageUrl
    }
  });
  revalidatePath("/faculty-showcase");
}

export async function deleteRecord(model: string, id: number, path: string) {
  if (model === "notice") await prisma.notice.delete({ where: { id } });
  if (model === "galleryImage") await prisma.galleryImage.delete({ where: { id } });
  if (model === "achievement") await prisma.achievement.delete({ where: { id } });
  if (model === "testimonial") await prisma.testimonial.delete({ where: { id } });
  if (model === "faculty") await prisma.faculty.delete({ where: { id } });
  revalidatePath(path);
}
