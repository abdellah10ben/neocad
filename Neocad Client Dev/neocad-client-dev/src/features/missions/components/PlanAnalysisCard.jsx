import { useMemo, useRef, useState } from "react";
import { Box, Chip, LinearProgress } from "@mui/material";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import "pdfjs-dist/legacy/build/pdf.worker.entry";
import CardHeader from "../../../layouts/containers/CardHeader";
import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import ClassicIconButton from "../../../components/atoms/buttons/IconButton";
import TextButton from "../../../components/atoms/buttons/TextButton";
import Annotation from "../../../components/atoms/typographies/Annotation";
import Description from "../../../components/atoms/typographies/Description";

pdfjsLib.GlobalWorkerOptions.workerSrc = "";

const keywordGroups = {
  niveaux: ["RDC", "R+1", "R+2", "R+3", "R-1", "SS1", "Sous-sol"],
  lots: ["CVC", "CFO", "CFA", "Electricite", "Plomberie", "Gros oeuvre", "Peinture", "Facade", "VRD"],
  controle: ["reserve", "securite", "acces", "local technique", "gaine", "circulation", "fondation", "assainissement"],
};

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

function findKeywords(text, words) {
  const normalized = text.toLowerCase();
  return words.filter((word) => normalized.includes(word.toLowerCase()));
}

function getFileKind(file) {
  const name = file.name.toLowerCase();
  if (file.type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  if (file.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(name)) return "image";
  return "unknown";
}

function normalizeText(value) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\(cid:\d+\)/g, "")
    .trim();
}

function extractPlanMeta(text, pageNumber) {
  const cleaned = normalizeText(text);
  const planNumber =
    cleaned.match(/N[°o]\s*de\s*plan\s*:?\s*(\d+)/i)?.[1] ||
    cleaned.match(/\b(\d{3,4})\b/)?.[1] ||
    `Page ${pageNumber}`;
  const drawingName =
    cleaned.match(/Nom\s+de\s+Dessin\s*:?\s*(.+?)(?:Mai|Format|Echelle|$)/i)?.[1]?.trim() ||
    cleaned.match(/(PLAN\s+(?:DE|D')\s+[A-ZÀ-Ÿ ]+|FA[ÇC]ADE\s+[A-ZÀ-Ÿ ]+|COUPE\s+[A-ZÀ-Ÿ +]+)/i)?.[1]?.trim() ||
    `Plan page ${pageNumber}`;
  const scale = cleaned.match(/Echelle\s*:?\s*([0-9/]+)/i)?.[1] || null;

  return {
    page: pageNumber,
    planNumber,
    drawingName,
    scale,
    preview: cleaned.slice(0, 180),
  };
}

async function extractPdfText(file) {
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const maxPages = Math.min(pdf.numPages, 13);
  const pages = [];
  const sheets = [];

  for (let pageNumber = 1; pageNumber <= maxPages; pageNumber += 1) {
    try {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      const pageText = content.items.map((item) => item.str).join(" ");
      pages.push(pageText);
      sheets.push({
        ...extractPlanMeta(pageText, pageNumber),
        width: Math.round(viewport.width),
        height: Math.round(viewport.height),
      });
    } catch (error) {
      sheets.push({
        page: pageNumber,
        planNumber: `Page ${pageNumber}`,
        drawingName: "Page non lisible automatiquement",
        scale: null,
        preview: "",
        error: true,
      });
    }
  }

  return {
    pages: pdf.numPages,
    text: pages.join("\n"),
    scannedPages: maxPages,
    sheets,
  };
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.width, height: image.height });
    image.onerror = reject;
    image.src = URL.createObjectURL(file);
  });
}

function buildSuggestions({ mission, extracted }) {
  const detectedLots = extracted?.lots || [];
  const base = [
    mission?.level?.name ? `Niveau mission: ${mission.level.name}` : null,
    mission?.zone?.name ? `Zone mission: ${mission.zone.name}` : null,
    detectedLots.length ? `Lots detectes: ${detectedLots.join(", ")}` : null,
  ].filter(Boolean);

  if (base.length) return base;

  return ["Associer le plan a un niveau", "Associer le plan a une zone", "Verifier les lots techniques"];
}

const PlanAnalysisCard = ({ mission }) => {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const suggestions = useMemo(() => buildSuggestions({ mission, extracted: analysis }), [mission, analysis]);

  const handleFileChange = async (event) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setAnalysis(null);
    setError(null);
    event.target.value = "";
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      let extracted = {
        type: file.type || file.name.split(".").pop()?.toUpperCase() || "unknown",
        size: file.size,
        pages: null,
        scannedPages: null,
        textPreview: "",
        sheets: [],
        niveaux: [],
        lots: [],
        controle: [],
        dimensions: null,
      };

      const fileKind = getFileKind(file);

      if (fileKind === "pdf") {
        const pdfData = await extractPdfText(file);
        extracted = {
          ...extracted,
          pages: pdfData.pages,
          scannedPages: pdfData.scannedPages,
          textPreview: pdfData.text.slice(0, 420),
          sheets: pdfData.sheets,
          niveaux: uniq(findKeywords(pdfData.text, keywordGroups.niveaux)),
          lots: uniq(findKeywords(pdfData.text, keywordGroups.lots)),
          controle: uniq(findKeywords(pdfData.text, keywordGroups.controle)),
        };
      } else if (fileKind === "image") {
        extracted = {
          ...extracted,
          dimensions: await readImage(file),
        };
      } else {
        throw new Error("Format non supporte. Utilise un PDF, PNG ou JPG.");
      }

      setAnalysis(extracted);
    } catch (err) {
      setError(err.message || "Analyse impossible pour ce fichier");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <ClassicContainer variant="classic">
      <CardHeader
        title="Analyse de plan"
        tool={
          <ClassicIconButton
            icon={<AnalyticsIcon />}
            variant="contained"
            type="button"
            size="medium"
          />
        }
      />

      <Box sx={styles.body}>
        <Box sx={styles.actions}>
          <TextButton type="button" size="small" onClick={() => fileInputRef.current?.click()}>
            <Box component="span" sx={styles.uploadLabel}>
              <UploadFileIcon fontSize="small" />
              Importer
            </Box>
          </TextButton>
          <input
            hidden
            ref={fileInputRef}
            type="file"
            accept="application/pdf,image/png,image/jpeg"
            onChange={handleFileChange}
          />
          <TextButton type="button" size="small" disabled={!file || isAnalyzing} onClick={handleAnalyze}>
            Analyser
          </TextButton>
        </Box>

        {file ? <Annotation child={file.name} /> : <Description child="Aucun plan selectionne" />}
        {isAnalyzing ? <LinearProgress sx={styles.progress} /> : null}
        {error ? <Description child={error} color="error.main" /> : null}

        {analysis ? (
          <Box sx={styles.results}>
            <Box sx={styles.row}>
              <Chip size="small" label={analysis.type.includes("pdf") ? `${analysis.pages} page(s)` : "Image"} />
              {analysis.scannedPages ? <Chip size="small" label={`${analysis.scannedPages} page(s) lue(s)`} /> : null}
              {analysis.dimensions ? (
                <Chip size="small" label={`${analysis.dimensions.width} x ${analysis.dimensions.height}px`} />
              ) : null}
            </Box>

            {analysis.sheets.length ? (
              <Box sx={styles.section}>
                <Annotation child="Feuilles detectees" />
                <Box sx={styles.sheetList}>
                  {analysis.sheets.slice(0, 6).map((sheet) => (
                    <Box sx={styles.sheetRow} key={`${sheet.page}-${sheet.planNumber}`}>
                      <Chip size="small" label={`P${sheet.page}`} />
                      <Description child={`${sheet.planNumber} - ${sheet.drawingName}`} />
                    </Box>
                  ))}
                  {analysis.sheets.length > 6 ? (
                    <Annotation child={`+ ${analysis.sheets.length - 6} autres feuilles`} />
                  ) : null}
                </Box>
              </Box>
            ) : null}

            <Box sx={styles.section}>
              <Annotation child="Donnees detectees" />
              <Box sx={styles.chips}>
                {[...analysis.niveaux, ...analysis.lots, ...analysis.controle].length ? (
                  [...analysis.niveaux, ...analysis.lots, ...analysis.controle].map((item) => (
                    <Chip key={item} size="small" label={item} />
                  ))
                ) : (
                  <Description child="Aucun mot-cle detecte automatiquement" />
                )}
              </Box>
            </Box>

            <Box sx={styles.section}>
              <Annotation child="Actions proposees" />
              {suggestions.map((item) => (
                <Description key={item} child={item} />
              ))}
            </Box>

            {analysis.textPreview ? (
              <Box sx={styles.preview}>
                <Annotation child={analysis.textPreview} />
              </Box>
            ) : null}
          </Box>
        ) : null}
      </Box>
    </ClassicContainer>
  );
};

const styles = {
  body: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginTop: "16px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },
  uploadLabel: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
  },
  progress: {
    width: "100%",
  },
  results: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  row: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  sheetList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  sheetRow: {
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr)",
    alignItems: "center",
    gap: "8px",
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
  },
  preview: {
    width: "100%",
    maxHeight: "110px",
    overflow: "auto",
    borderTop: "1px solid #EDEDED",
    paddingTop: "10px",
  },
};

export default PlanAnalysisCard;
