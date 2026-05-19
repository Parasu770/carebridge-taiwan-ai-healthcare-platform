from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
import torch


MODEL_NAME = "facebook/nllb-200-distilled-600M"


LANGUAGE_CODES = {
    "English": "eng_Latn",
    "Chinese": "zho_Hant",
    "Tamil": "tam_Taml",
    "Hindi": "hin_Deva",
    "Indonesian": "ind_Latn",
    "Vietnamese": "vie_Latn",
    "Japanese": "jpn_Jpan",
    "Korean": "kor_Hang",
}


class NLLBTranslator:
    def __init__(self):
        print("Loading NLLB translation model...")

        self.tokenizer = AutoTokenizer.from_pretrained(
            MODEL_NAME,
            local_files_only=True
        )

        self.model = AutoModelForSeq2SeqLM.from_pretrained(
            MODEL_NAME,
            local_files_only=True
        )

        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        self.model.to(self.device)

        print(f"NLLB model loaded on: {self.device}")

    def translate(
        self,
        text,
        source_language,
        target_language
    ):
        source_code = LANGUAGE_CODES[source_language]
        target_code = LANGUAGE_CODES[target_language]

        self.tokenizer.src_lang = source_code

        encoded = self.tokenizer(
            text,
            return_tensors="pt"
        ).to(self.device)

        generated_tokens = self.model.generate(
            **encoded,
            forced_bos_token_id=self.tokenizer.convert_tokens_to_ids(target_code),
            max_length=256
        )

        translated_text = self.tokenizer.batch_decode(
            generated_tokens,
            skip_special_tokens=True
        )[0]

        return translated_text


if __name__ == "__main__":
    translator = NLLBTranslator()

    tests = [
        ("I need to see a doctor.", "English", "Chinese"),
        ("I fell down and my ankle is swollen.", "English", "Chinese"),
        ("我需要看醫生。", "Chinese", "English"),
        ("I have chest pain.", "English", "Tamil"),
    ]

    for text, src, tgt in tests:
        print("\nInput:", text)
        print("From:", src, "To:", tgt)

        output = translator.translate(text, src, tgt)

        print("Output:", output)