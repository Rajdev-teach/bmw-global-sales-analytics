"""Rebuild the public aggregate from original PBIX files; do not publish inputs.
Usage: python scripts/extract.py final.pbix second.pbix
Requires pbixray==0.15.5 and pandas. No refresh or source connection is executed.
"""
import sys,json,pathlib
from pbixray import PBIXRay

def main():
    if len(sys.argv)!=3:
        raise SystemExit('Supply final and second PBIX paths, in that order.')
    with PBIXRay(sys.argv[1]) as final, PBIXRay(sys.argv[2]) as earlier:
        df=final.get_table('Worksheet')
        assert df.equals(earlier.get_table('Worksheet')), 'Source tables differ; review before publishing.'
        assert len(df)==50000
        assert int(df.Sales_Volume.sum())==253375734
        assert (df.Revenue==df.Price_USD*df.Sales_Volume).all()
        grouped=df.groupby(['Year','Region','Fuel_Type','Model'],sort=True).agg(sales=('Sales_Volume','sum'),revenue=('Revenue','sum'),records=('Model','size')).reset_index()
        result={'columns':list(grouped.columns),'rows':grouped.values.tolist(),'totalSales':int(df.Sales_Volume.sum()),'totalRevenue':int(df.Revenue.sum()),'recordCount':len(df)}
        output=pathlib.Path(__file__).resolve().parents[1]/'public/data.json'
        output.write_text(json.dumps(result,separators=(',',':')),encoding='utf8')
        print('Verified and exported',len(grouped),'aggregate groups.')

if __name__=='__main__':main()
