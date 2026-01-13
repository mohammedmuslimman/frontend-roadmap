import Nav from "./nav";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import WebGL from "three/addons/capabilities/WebGL.js"; // إضافة استيراد WebGL

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const canvasRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.fromTo(
      "h1",
      { scale: 1, pointerEvents: "auto", color: "#ffffff" }, // البدء بالحجم الحالي
      {
        duration: 2,
        yoyo: true, // إعادة الحركة
        repeat: 1, // التكرار مرة واحدة
        ease: "elastic",
        scale: 1.1, // التكبير إلى 150%
        color: "blue",
        pointerEvents: "none",
      }
    );
    gsap.to("#mohammed", {
      duration: 2,
      letterSpacing: "30px",
      scale: 1.2,
      repeat: 1,
      yoyo: true,
      ease: "circ",
    });
  }, []);

  const handleClick = () => {
    gsap.to("h1", {
      duration: 1,
      ease: "bounce",
      color: "#93c5fd",
      opacity: 0.7,
      yPercent: -210,
      repeat: 1,
      yoyo: true,
    });
  };

  useEffect(() => {
    gsap.to("#p-footer", {
      scrollTrigger: {
        trigger: "footer",
        toggleActions: "restart",
      },
      y: -26,
      duration: 1,
      scale: 1,
      opacity: 1,
    });
    gsap.to("#div-footer", {
      scrollTrigger: {
        trigger: "#div-footer",
        start: "top 75%",
        end: "top 20%",
        scrub: 3,
        toggleActions: "restart pause reverse pause",
        toggleClass: "shadow-lg",
      },
      width: "100%",
      duration: 1,
    });
  }, []);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0000ff); // لون أزرق
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);

    // إضافة عنصر canvas إلى div باستخدام canvasRef
    if (canvasRef.current) {
      canvasRef.current.appendChild(renderer.domElement);
    }

    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    const points = [];
    points.push(new THREE.Vector3(-7, 0, 0));
    points.push(new THREE.Vector3(0, 7, 0));
    points.push(new THREE.Vector3(7, 0, 0));
    const geometry2 = new THREE.BufferGeometry().setFromPoints(points);
    const material2 = new THREE.LineBasicMaterial({ color: 0xffffff });
    const line = new THREE.Line(geometry2, material2);
    scene.add(line);
    camera.position.set(0, 0, 7);
    camera.lookAt(0, 0, 0);

    function animate() {
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      cube.rotation.z += 0.01;
      renderer.render(scene, camera);
    }
    renderer.setAnimationLoop(animate);
    // التحقق من دعم WebGL2
    if (WebGL.isWebGL2Available()) {
      // تنفيذ وظيفة التحريك أو أي تهيئة أخرى إذا كان WebGL2 مدعومًا
      animate();
    } else {
      // عرض رسالة تحذير إذا لم يكن WebGL2 مدعومًا
      const warning = WebGL.getWebGL2ErrorMessage();
      document.getElementById("container")?.appendChild(warning);
    }
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // التنظيف عند مغادرة المكون
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <Nav />
      <main className="flex flex-col justify-evenly items-center px-10 mt-10 bg-gray-300 h-screen">
        <button onClick={handleClick}>
          <h1 className="text-white text-4xl tracking-wide">
          Peace be upon you.
          </h1>
        </button>
        <p
          id="mohammed"
          className="w-10/12 text-center h-10 bg-blue-600 pt-2 pl-4 text-white"
        >
          Mohammed
        </p>
      </main>
      <footer className="flex justify-between">
        <div id="div-footer" className="bg-purple-300 w-16 h-10 absolute"></div>
        <p
          id="p-footer"
          className="text-center text-sm text-white mt-10 mx-auto scale-50"
        >
          &copy; {new Date().getFullYear()} Peace be upon you. All rights
          reserved.
        </p>
      </footer>
      <div ref={canvasRef} id="container"></div> {/* إضافة id container */}
    </>
  );
};

export default Index;
