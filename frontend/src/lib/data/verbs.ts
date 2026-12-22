import { VerbEntry, VerbCategory } from "@/types";
import rawVerbs from "./verbs-catalog.json";
import rawCategories from "./verb-categories.json";

export const VERB_CATEGORIES: VerbCategory[] = rawCategories as VerbCategory[];
export const MASTER_VERB_DATABASE: VerbEntry[] = rawVerbs as VerbEntry[];
