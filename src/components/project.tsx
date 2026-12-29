import React from "react";

import HeaderProject from "@/components/header-project";
import Image from "@/components/image";
import Layout from "@/components/layout";
import {
  Lightbox,
  LightboxClose,
  LightboxContent,
  LightboxHeader,
  LightboxItem,
  LightboxMedia,
  LightboxNext,
  LightboxPrevious,
  LightboxSlide,
  LightboxSlides,
  LightboxZoom,
  createLightboxHandle,
} from "@/components/lightbox";
import ProjectPagination from "@/components/project-pagination";
import Seo from "@/components/seo";

export type EmiliaProjectProps = {
  project: {
    excerpt: string;
    date: string;
    slug: string;
    title: string;
    areas: string[];
    cover: string;
    coverHash?: string | undefined;
    coverWidth?: number | undefined;
    coverHeight?: number | undefined;
  };
  images: {
    name: string;
    url: string;
    hash?: string | undefined;
    width?: number | undefined;
    height?: number | undefined;
  }[];
  prev: {
    slug: string;
    title: string;
    cover: string;
    coverHash?: string | undefined;
    coverWidth?: number | undefined;
    coverHeight?: number | undefined;
  } | null;
  next: {
    slug: string;
    title: string;
    cover: string;
    coverHash?: string | undefined;
    coverWidth?: number | undefined;
    coverHeight?: number | undefined;
  } | null;
};

const Project: React.FC<React.PropsWithChildren<EmiliaProjectProps>> = ({
  project,
  images,
  prev,
  next,
  children,
}) => {
  const handle = createLightboxHandle();

  return (
    <Layout>
      <Seo />
      <HeaderProject
        title={project.title}
        description={children}
        areas={project.areas}
        date={project.date}
      />
      <div className="relative z-10 container -mt-24 md:-mt-32">
        <div className="animate-in fade-in flex flex-col gap-4 delay-800 duration-700 md:flex-row md:flex-wrap">
          {images.map((image, index) => {
            const ratio = image.width && image.height ? image.width / image.height : 1;
            return (
              <button
                key={image.url}
                onClick={() => handle.open(String(index))}
                className="relative h-auto w-full cursor-zoom-in border-none p-0 text-left outline-none md:h-64 md:w-auto md:grow lg:h-80"
                style={{
                  flexBasis: `${ratio * 12}rem`,
                  flexGrow: ratio,
                }}
                aria-label={`View ${image.name} in full screen`}
              >
                <Image
                  src={image.url}
                  alt={image.name}
                  hash={image.hash}
                  width={image.width}
                  height={image.height}
                  className="block h-full w-full object-cover shadow-lg"
                />
              </button>
            );
          })}
          {/* Prevent last row stretching - only on md+ */}
          <div className="hidden grow-[100] md:block" style={{ flexBasis: "24rem" }} />
        </div>
        <ProjectPagination prev={prev} next={next} />
      </div>

      <Lightbox handle={handle}>
        <LightboxContent aria-label="Project images">
          <LightboxSlides>
            {images.map((image, index) => (
              <LightboxSlide key={image.url}>
                <LightboxItem index={index} itemId={String(index)} caption={image.name}>
                  <LightboxZoom>
                    <LightboxMedia width={image.width ?? 0} height={image.height ?? 0}>
                      <Image
                        src={image.url}
                        alt={image.name}
                        hash={image.hash}
                        width={image.width}
                        height={image.height}
                        className="block h-auto w-full"
                      />
                    </LightboxMedia>
                  </LightboxZoom>
                </LightboxItem>
              </LightboxSlide>
            ))}
          </LightboxSlides>
          <LightboxHeader>
            <LightboxClose />
          </LightboxHeader>
          <LightboxPrevious />
          <LightboxNext />
        </LightboxContent>
      </Lightbox>
    </Layout>
  );
};

export default Project;
