// @ts-nocheck
import { DialogContent, Stack } from "@mui/material";

import MetaDescription from "./MetaDescription";
import AddedSeoFields from "./AddedSeoFields";
import AddedImages from "./AddedImages";
import AddedThumbnail from "./AddedThumbnail";
import AddedStatus from "./AddedStatus";
import Tags from "./Tags";
import CancellationWindowHrs from "./CancellationWindowHrs";
import AvailableRemotely from "./AvailableRemotely";
import Location from "./Location";
import DurationMins from "./DurationMins";
import Currency from "./Currency";
import Category from "./Category";
import Description from "./Description";
import ShortDescription from "./ShortDescription";
import NameX from "./NameX";

export default function Name({ border, categories, currencies, fg, fieldSx, form, handleImageChange, handleThumbnailChange, main, removeImage, set, subcategories, toggle }) {
  return (
    <DialogContent>
        <Stack gap={1.8} sx={{ pt: 0.5 }}>
            <NameX fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <ShortDescription fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <Description fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <Category categories={categories} fg={fg} fieldSx={fieldSx} form={form} set={set} subcategories={subcategories} />
    
            <Currency currencies={currencies} fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <DurationMins fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <Location fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <AvailableRemotely fg={fg} form={form} main={main} toggle={toggle} />
    
            <CancellationWindowHrs fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <Tags fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            {/* Added: Status */}
            <AddedStatus fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            {/* Added: Thumbnail */}
            <AddedThumbnail border={border} fg={fg} fieldSx={fieldSx} form={form} handleThumbnailChange={handleThumbnailChange} />
    
            {/* Added: Images */}
            <AddedImages border={border} fg={fg} fieldSx={fieldSx} form={form} handleImageChange={handleImageChange} removeImage={removeImage} />
    
            {/* Added: SEO fields */}
            <AddedSeoFields fg={fg} fieldSx={fieldSx} form={form} set={set} />
    
            <MetaDescription fg={fg} fieldSx={fieldSx} form={form} set={set} />
        </Stack>
    </DialogContent>
  );
}
