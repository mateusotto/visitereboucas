import {
  Fragment,
  useState,
  useRef,
  useEffect,
  useId,
  type FocusEvent,
  type MouseEvent,
  type KeyboardEvent,
} from "react";
import "../styles/food-place-attributes.css";
import type { LucideIcon } from "lucide-react";
import {
  Tractor,
  House,
  Leaf,
  ChefHat,
  Music,
  Utensils,
  CookingPot,
  MilkOff,
  WheatOff,
} from "lucide-react";

interface Attribute {
  label: string;
  icon: LucideIcon;
  category: "food" | "access" | "local";
}

const attributesMap: Record<string, Attribute[]> = {
  "padaria-lopes": [
    {
      label: "Produtos da agricultura familiar",
      icon: Tractor,
      category: "local",
    },
    { label: "Produção artesanal", icon: House, category: "local" },
    { label: "Opções vegetarianas", icon: Leaf, category: "food" },
  ],
  gumeiro: [
    { label: "Culinária regional", icon: ChefHat, category: "local" },
    { label: "Música ao vivo", icon: Music, category: "local" },
    { label: "Comida caseira", icon: Utensils, category: "local" },
  ],
  "dal-pizzol": [
    { label: "Preparo sob solicitação", icon: CookingPot, category: "food" },
    { label: "Opções sem lactose", icon: MilkOff, category: "food" },
    { label: "Opções sem glúten", icon: WheatOff, category: "food" },
  ],
};

export const FoodAttributeLegend = () => {
  return (
    <div className="food-attribute-legend">
      <span>
        <span className="dot food-dot" aria-hidden="true" />
        Alimentação
      </span>
      <span>
        <span className="dot local-dot" aria-hidden="true" />
        Identidade local
      </span>
      <small>Atributos ilustrativos</small>
    </div>
  );
};

export default function FoodPlaceAttributes({ placeId }: { placeId: string }) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const tooltipId = useId();
  const attributes = attributesMap[placeId];

  useEffect(() => {
    const handleClickOutside = (e: PointerEvent) => {
      if (groupRef.current && !groupRef.current.contains(e.target as Node)) {
        setActiveIndex(null);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  if (!attributes) return null;

  const handleButtonFocus = (index: number) => {
    setActiveIndex(index);
  };

  const handleButtonBlur = (e: FocusEvent<HTMLButtonElement>) => {
    if (!groupRef.current?.contains(e.relatedTarget as Node)) {
      setActiveIndex(null);
    }
  };

  const handleButtonClick = (
    e: MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    e.stopPropagation();
    setActiveIndex(index);
  };

  const handleGroupLeave = () => {
    if (
      document.activeElement &&
      !groupRef.current?.contains(document.activeElement)
    ) {
      setActiveIndex(null);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && activeIndex !== null) {
      e.preventDefault();
      e.stopPropagation();
      setActiveIndex(null);
    }
  };

  return (
    <div
      ref={groupRef}
      className="food-attributes"
      role="group"
      aria-label="Atributos ilustrativos"
      onPointerLeave={handleGroupLeave}
      onKeyDown={handleKeyDown}
    >
      {attributes.map((attr, index) => {
        const IconComponent = attr.icon;
        const isActive = activeIndex === index;
        const buttonId = `${tooltipId}-control-${index}`;

        return (
          <Fragment key={attr.label}>
            <button
              key={buttonId}
              id={buttonId}
              type="button"
              className={attr.category}
              aria-label={`${attr.label} (ilustrativo)`}
              aria-describedby={isActive ? tooltipId : undefined}
              aria-expanded={isActive ? "true" : "false"}
              onFocus={() => handleButtonFocus(index)}
              onBlur={handleButtonBlur}
              onClick={(e) => handleButtonClick(e, index)}
              onPointerEnter={() => handleButtonFocus(index)}
            >
              <IconComponent aria-hidden="true" />
            </button>
            {isActive && (
              <span
                role="tooltip"
                id={tooltipId}
                className="food-attribute-tooltip"
              >
                <span>{attr.label}</span>
                <small>Ilustrativo</small>
              </span>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
